import { Injectable, UnauthorizedException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PassportStrategy } from '@nestjs/passport'
import { ExtractJwt, Strategy } from 'passport-jwt'
import { PrismaService } from '../prisma/prisma.service'

export type JwtPayload = {
  sub: string
  email: string
  role: 'MEMBER' | 'LEADERSHIP'
  tokenVersion: number
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
    })
  }

  async validate(payload: JwtPayload) {
    // Reject tokens that don't contain a valid version.
    if (!Number.isInteger(payload.tokenVersion)) {
      throw new UnauthorizedException('Invalid authentication token')
    }

    const member = await this.prisma.member.findUnique({
      where: { id: payload.sub },
      select: { tokenVersion: true },
    })

    // Reject deleted accounts and tokens issued before a password reset.
    if (!member || member.tokenVersion !== payload.tokenVersion) {
      throw new UnauthorizedException('Session expired. Please log in again.')
    }

    return {
      memberId: payload.sub,
      email: payload.email,
      role: payload.role,
    }
  }
}