import { Injectable, Inject } from '@nestjs/common';
import { IUserRepository, User, Email } from '@template/domain';
import { Database } from '../client';
import { DB_CONNECTION } from '../database.module';
import { usersTable } from '../schema/users.schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class DrizzleUserRepository implements IUserRepository {
  constructor(@Inject(DB_CONNECTION) private readonly db: Database) {}

  async findById(id: string): Promise<User | null> {
    const row = await this.db.query.usersTable.findFirst({
      where: eq(usersTable.id, id),
    });

    if (!row) return null;
    return this.mapToDomain(row);
  }

  async findByEmail(email: string): Promise<User | null> {
    const row = await this.db.query.usersTable.findFirst({
      where: eq(usersTable.email, email),
    });

    if (!row) return null;
    return this.mapToDomain(row);
  }

  async save(user: User): Promise<void> {
    await this.db
      .insert(usersTable)
      .values({
        id: user.id,
        email: user.email.value,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      })
      .onConflictDoUpdate({
        target: usersTable.id,
        set: {
          email: user.email.value,
          updatedAt: user.updatedAt,
        },
      });
  }

  async delete(user: User): Promise<void> {
    await this.db.delete(usersTable).where(eq(usersTable.id, user.id));
  }

  private mapToDomain(row: any): User {
    const email = Email.create(row.email).getValue();
    const user = User.create(row.id, email);
    // Note: In real app, we should reconstruct User with correct createdAt/updatedAt
    return user;
  }
}
