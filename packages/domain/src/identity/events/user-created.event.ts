import { IDomainEvent } from '../../shared/domain-event.base';

export class UserCreatedEvent implements IDomainEvent {
  public dateTimeOccurred: Date;
  public aggregateId: string;

  constructor(aggregateId: string) {
    this.aggregateId = aggregateId;
    this.dateTimeOccurred = new Date();
  }

  getAggregateId(): string {
    return this.aggregateId;
  }
}
