import { IUseCase } from '../../shared/use-case.port';
import { Result } from '../../shared/result';
import { User } from '../entities/user.entity';
import { Email } from '../value-objects/email.vo';
import { IUserRepository } from '../ports/user.repository.port';

export interface CreateUserRequest {
  id: string;
  email: string;
}

export class CreateUserUseCase implements IUseCase<CreateUserRequest, User> {
  constructor(private readonly userRepository: IUserRepository) {}

  public async execute(request: CreateUserRequest): Promise<Result<User>> {
    const emailOrError = Email.create(request.email);

    if (emailOrError.isFailure) {
      return Result.fail<User, string>(emailOrError.error as string);
    }

    const email = emailOrError.getValue();
    const existingUser = await this.userRepository.findByEmail(email.value);

    if (existingUser) {
      return Result.fail<User, string>('User already exists');
    }

    const user = User.create(request.id, email);
    await this.userRepository.save(user);

    return Result.ok<User>(user);
  }
}
