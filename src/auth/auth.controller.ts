import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { GetUser } from './decorators/get-user.decorator';
import { LoginDto } from './dto/request/login.dto';
import { RefreshDto } from './dto/request/refresh.dto';
import { ForgotPasswordDto } from './dto/request/forgot-password.dto';
import { ResetPasswordDto } from './dto/request/reset-password.dto';
import { AuthGuard } from './guards/auth.guard';
import { LoginResponseDto } from './dto/response/login-response.dto';
import {
  ApiAuthResponses,
  ApiCreateResponse,
  ApiGetOneResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import { RefreshTokenResponseDto } from './dto/response/refresh-token-response.dto';
import { GeneralMessageResponseDto } from './dto/response/general-message-response.dto';
import type { ITokenPayload } from './interfaces/ITokenPayload.interface';

@ApiTags('Autenticacion')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('login')
  @ApiAuthResponses()
  @ApiCreatedResponse({
    description: 'Si el correo existe, devuelve un token de recuperación.',
    type: LoginResponseDto,
  })
  async login(@Body() loginDto: LoginDto): Promise<LoginResponseDto> {
    return await this.authService.login(loginDto);
  }

  @Post('refresh')
  @ApiCreateResponse(
    RefreshTokenResponseDto,
    'Para obtener un nuevo para de tokens',
  )
  async refresh(
    @Body() refreshDto: RefreshDto,
  ): Promise<RefreshTokenResponseDto> {
    return await this.authService.refresh(refreshDto.refreshToken);
  }

  @Post('forgot-password')
  @ApiCreateResponse(
    GeneralMessageResponseDto,
    'Para obtener un token de recuperacion',
  )
  async forgotPassword(
    @Body() forgotPasswordDto: ForgotPasswordDto,
  ): Promise<GeneralMessageResponseDto> {
    return await this.authService.forgotPassword(forgotPasswordDto);
  }

  @Post('reset-password')
  @ApiCreateResponse(
    GeneralMessageResponseDto,
    'Para restablecer la contraseña usando un token de recuperación',
  )
  async resetPassword(
    @Body() resetPasswordDto: ResetPasswordDto,
  ): Promise<GeneralMessageResponseDto> {
    return await this.authService.resetPassword(resetPasswordDto);
  }
}
