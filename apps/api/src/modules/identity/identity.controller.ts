import { Controller, Post, Body, UsePipes, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { IdentityService } from './identity.service';
import { createUserSchema, CreateUserDto } from '@template/shared';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { AuthGuard } from '../../common/guards/auth.guard';

@ApiTags('Identity')
@Controller('users')
export class IdentityController {
  constructor(private readonly identityService: IdentityService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @UsePipes(new ZodValidationPipe(createUserSchema))
  async create(@Body() dto: CreateUserDto) {
    const user = await this.identityService.create(dto);
    return {
      success: true,
      data: {
        id: user.id,
        email: user.email.value,
      },
    };
  }

  @Post('me')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user profile' })
  getProfile(@Body() user: any) {
    return {
      success: true,
      data: user,
    };
  }
}
