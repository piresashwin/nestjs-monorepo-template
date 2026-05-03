import { Injectable, InternalServerErrorException, UnprocessableEntityException } from '@nestjs/common';
import { CreateUserUseCase, CreateUserRequest, User } from '@template/domain';
import { CreateUserDto } from '@template/shared';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class IdentityService {
  constructor(private readonly createUserUseCase: CreateUserUseCase) {}

  async create(dto: CreateUserDto): Promise<User> {
    const request: CreateUserRequest = {
      id: uuidv4(),
      email: dto.email,
    };

    const result = await this.createUserUseCase.execute(request);

    if (result.isFailure) {
      throw new UnprocessableEntityException(result.error);
    }

    return result.getValue();
  }
}
