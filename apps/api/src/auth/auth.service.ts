import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { compare, hash } from 'bcryptjs'
import {
  createHash,
  randomBytes,
} from 'node:crypto'
import { PrismaService } from '../prisma/prisma.service'
import { EmailService } from '../email/email.service'
import { LoginDto } from './dto/login.dto'
import { UpdateProfileDto } from './dto/update-profile.dto'
import { AcceptInvitationDto } from './dto/accept-invitation.dto'
import { RequestPasswordUpdateDto } from './dto/request-password-update.dto'
import { ResetPasswordDto } from './dto/reset-password.dto'

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService,
        private readonly emailService: EmailService,
    ) {}
    async login(loginDto: LoginDto) {
        const email = loginDto.email.trim().toLowerCase()

        const member = await this.prisma.member.findUnique({
            where: { email },
        })

        if (!member) {
            throw new UnauthorizedException('Invalid email or password')
        }

        const passwordMatches = await compare(
            loginDto.password,
            member.passwordHash,
        )

        if (!passwordMatches) {
            throw new UnauthorizedException('Invalid email or password')
        }

        const payload = {
            sub: member.id,
            email: member.email,
            role: member.role,
            tokenVersion: member.tokenVersion,
        }

        const accessToken = await this.jwtService.signAsync(payload)

        return {
        accessToken,
        member: {
            id: member.id,
            name: member.name,
            email: member.email,
            role: member.role,
            title: member.title,
            bio: member.bio,
            disciplines: member.disciplines,
            profileImage: member.profileImage,
        },
        }
    }

    async getCurrentMember(memberId: string) {
        const member = await this.prisma.member.findUnique({
            where: { id: memberId },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                title: true,
                bio: true,
                disciplines: true,
                profileImage: true,
            },
        })

        if (!member) {
            throw new UnauthorizedException('Member account no longer exists.')
        }

        return member
    }

    async updateProfile(memberId: string, updateProfileDto: UpdateProfileDto) {
        const member = await this.prisma.member.update({
            where: { id: memberId },
            data: updateProfileDto,
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                title: true,
                bio: true,
                disciplines: true,
                profileImage: true,
            },
        })

        return member
    }

    async acceptInvitation(dto: AcceptInvitationDto) {
        const tokenHash = createHash('sha256').update(dto.token).digest('hex')
        const now = new Date()
        const member = await this.prisma.member.findFirst({
            where: {
                invitationTokenHash: tokenHash,
                invitationExpiresAt: { gt: now },
            },
            select: { id: true },
        })

        if (!member) {
            throw new UnauthorizedException(
                'This invitation link is invalid or has expired.',
            )
        }

        const passwordHash = await hash(dto.password, 12)
        const result = await this.prisma.member.updateMany({
            where: {
                id: member.id,
                invitationTokenHash: tokenHash,
                invitationExpiresAt: { gt: now },
            },
            data: {
                passwordHash,
                invitationTokenHash: null,
                invitationExpiresAt: null,
            },
        })

        if (result.count !== 1) {
            throw new UnauthorizedException(
                'This invitation link is invalid or has expired.',
            )
        }

        return { success: true }
    }

    async forgotPassword(dto: RequestPasswordUpdateDto) {
        const email = dto.email.trim().toLowerCase()

        const member = await this.prisma.member.findUnique({
            where: { email },
            select: {
                id: true,
                email: true,
                name: true,
            },
        })

        // Always return the same response, even if the account
        // does not exist. This prevents account enumeration.
        if (!member) {
            return {
            message:
                'If an account exists for that email, a password update link will be sent.',
            }
        }

        const token = randomBytes(32).toString('hex')
        const tokenHash = createHash('sha256')
            .update(token)
            .digest('hex')

        const expiresAt = new Date(Date.now() + 30 * 60 * 1000)

        await this.prisma.member.update({
            where: { id: member.id },
            data: {
                passwordResetTokenHash: tokenHash,
                passwordResetExpiresAt: expiresAt,
            },
        })

        try {
            await this.emailService.sendPasswordUpdate(
                member.email,
                member.name,
                token,
            )
        } catch (error) {
            // Do not reveal account existence through the public endpoint.
            // Log the failure for server-side troubleshooting.
            console.error('Password update email could not be sent:', error)
        }

        return {
            message:
            'If an account exists for that email, a password update link will be sent.',
        }
    }

    async requestPasswordChange(memberId: string) {
        const member = await this.prisma.member.findUnique({
            where: { id: memberId },
            select: {
                id: true,
                email: true,
                name: true,
            },
        })

        if (!member) {
            throw new UnauthorizedException(
                'Member account no longer exists.',
            )
        }

        const token = randomBytes(32).toString('hex')
        const tokenHash = createHash('sha256')
            .update(token)
            .digest('hex')

        const expiresAt = new Date(Date.now() + 30 * 60 * 1000)

        await this.prisma.member.update({
            where: { id: member.id },
            data: {
                passwordResetTokenHash: tokenHash,
                passwordResetExpiresAt: expiresAt,
            },
        })

        await this.emailService.sendPasswordUpdate(
            member.email,
            member.name,
            token,
        )

        return {
            message: 'A password update link has been sent to your account email.',
        }
    }

    async resetPassword(dto: ResetPasswordDto) {
        const tokenHash = createHash('sha256')
            .update(dto.token)
            .digest('hex')

        const now = new Date()

        const member = await this.prisma.member.findFirst({
            where: {
                passwordResetTokenHash: tokenHash,
                passwordResetExpiresAt: { gt: now },
            },
            select: { id: true },
        })

        if (!member) {
            throw new UnauthorizedException(
                'This password update link is invalid or has expired.',
            )
        }

        const passwordHash = await hash(dto.password, 12)

        // updateMany makes token consumption conditional on the token
        // still being valid. A second submission cannot reuse it.
        const result = await this.prisma.member.updateMany({
            where: {
                id: member.id,
                passwordResetTokenHash: tokenHash,
                passwordResetExpiresAt: { gt: now },
            },
            data: {
                passwordHash,
                passwordResetTokenHash: null,
                passwordResetExpiresAt: null,
                tokenVersion: {
                    increment: 1,
                },
            },
        })

        if (result.count !== 1) {
            throw new UnauthorizedException(
                'This password update link is invalid or has expired.',
            )
        }

        return {
            message: 'Your password has been updated successfully.',
        }
    }
}