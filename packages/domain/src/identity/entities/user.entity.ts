import { AggregateRoot } from '../../shared/aggregate-root.base';
import { Email } from '../value-objects/email.vo';
import { UserCreatedEvent } from '../events/user-created.event';

export class User extends AggregateRoot<string> {
  private _email: Email;

  private constructor(id: string, email: Email) {
    super(id);
    this._email = email;
  }

  public get email(): Email {
    return this._email;
  }

  public static create(id: string, email: Email): User {
    const user = new User(id, email);
    user.addDomainEvent(new UserCreatedEvent(user.id));
    return user;
  }
}
