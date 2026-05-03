export abstract class Entity<TId> {
  protected readonly _id: TId;
  public readonly createdAt: Date;
  public updatedAt: Date;

  constructor(id: TId, createdAt?: Date, updatedAt?: Date) {
    this._id = id;
    this.createdAt = createdAt || new Date();
    this.updatedAt = updatedAt || new Date();
  }

  get id(): TId {
    return this._id;
  }

  public equals(object?: Entity<TId>): boolean {
    if (object == null || object == undefined) {
      return false;
    }

    if (this === object) {
      return true;
    }

    if (!isEntity(object)) {
      return false;
    }

    return this._id === object._id;
  }
}

const isEntity = (v: any): v is Entity<any> => {
  return v instanceof Entity;
};
