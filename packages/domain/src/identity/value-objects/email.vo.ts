import { ValueObject } from '../../shared/value-object.base';
import { Result } from '../../shared/result';

export interface EmailProps {
  value: string;
}

export class Email extends ValueObject<EmailProps> {
  private constructor(props: EmailProps) {
    super(props);
  }

  public get value(): string {
    return this.props.value;
  }

  public static create(email: string): Result<Email> {
    if (!email || !email.includes('@')) {
      return Result.fail<Email, string>('Invalid email address');
    }
    return Result.ok<Email>(new Email({ value: email }));
  }
}
