import { Module, Provider } from '@nestjs/common';
import { IdentityController } from './identity.controller';
import { IdentityService } from './identity.service';
import { CreateUserUseCase } from '@template/domain';
import { DrizzleUserRepository, DB_CONNECTION } from '@template/database';

const CreateUserUseCaseProvider: Provider = {
  provide: CreateUserUseCase,
  useFactory: (userRepo: DrizzleUserRepository) => {
    return new CreateUserUseCase(userRepo);
  },
  inject: [DrizzleUserRepository],
};

@Module({
  controllers: [IdentityController],
  providers: [
    IdentityService,
    DrizzleUserRepository,
    CreateUserUseCaseProvider,
  ],
})
export class IdentityModule {}
