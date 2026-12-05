// src/admin/admin-auth.controller.ts
// Вход (`POST /admin/login`) и `GET /admin/me` — в `staff/session.controller.ts`: он отличает администратора от мастера.
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { AdminJwtGuard } from './admin-jwt.guard';

@Controller('admin')
export class AdminAuthController {
  @Get('check-auth')
  @UseGuards(AdminJwtGuard)
  @HttpCode(HttpStatus.OK)
  checkAuth() {
    return {
      success: true,
      message: 'Авторизация действительна',
      timestamp: new Date().toISOString(),
    };
  }

}
