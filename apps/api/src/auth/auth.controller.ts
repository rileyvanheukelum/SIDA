import {
    Body,
    Controller,
    Get,
    Post,
    Patch,
    UseGuards,
} from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'
import { AuthService } from './auth.service'
import { LoginDto } from './dto/login.dto'
import { UpdateProfileDto } from './dto/update-profile.dto'
import { AcceptInvitationDto } from './dto/accept-invitation.dto'
import { CurrentMember } from './current-member.decorator'
import { RequestPasswordUpdateDto } from './dto/request-password-update.dto'
import { ResetPasswordDto } from './dto/reset-password.dto'
import {
  Throttle,
  ThrottlerGuard,
} from '@nestjs/throttler'

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('login')
    login(@Body() loginDto: LoginDto) {
        return this.authService.login(loginDto)
    }

    @Post('accept-invitation')
    acceptInvitation(@Body() dto: AcceptInvitationDto) {
        return this.authService.acceptInvitation(dto)
    }

    @UseGuards(AuthGuard('jwt'))
    @Get('me')
    getCurrentMember(
    @CurrentMember()
    member: {
        memberId: string
        email: string
        role: 'MEMBER' | 'LEADERSHIP'
    },
    ) {
        return this.authService.getCurrentMember(member.memberId)
    }

    @UseGuards(AuthGuard('jwt'))
    @Patch('me')
    updateCurrentMember(
    @CurrentMember()
    member: {
        memberId: string
        email: string
        role: 'MEMBER' | 'LEADERSHIP'
    },
    @Body() updateProfileDto: UpdateProfileDto,
    ) {
    return this.authService.updateProfile(member.memberId, updateProfileDto)
    }

    @UseGuards(ThrottlerGuard)
    @Throttle({ default: { limit: 3, ttl: 60_000 } })
    @Post('forgot-password')
        forgotPassword(@Body() dto: RequestPasswordUpdateDto) {
        return this.authService.forgotPassword(dto)
    }

    @UseGuards(AuthGuard('jwt'), ThrottlerGuard)
    @Throttle({ default: { limit: 3, ttl: 15 * 60_000 } })
    @Post('request-password-change')
    requestPasswordChange(
    @CurrentMember()
    member: {
        memberId: string
        email: string
        role: 'MEMBER' | 'LEADERSHIP'
    },
    ) {
    return this.authService.requestPasswordChange(member.memberId)
    }

    @UseGuards(ThrottlerGuard)
    @Throttle({ default: { limit: 5, ttl: 60_000 } })
    @Post('reset-password')
    resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto)
    }
}