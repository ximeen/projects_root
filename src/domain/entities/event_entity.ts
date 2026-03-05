export class EventEntity {
  private _id: string;
  private _name: string;
  private _description: string | null;
  private _date: Date;
  private _location: string;
  private _maxGuests: number;
  private _isActive: boolean;
  private _createdAt: Date;
  private _updatedAt: Date;

  constructor(data: {
    id: string;
    name: string;
    description?: string | null;
    date: Date;
    location: string;
    maxGuests: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  }) {
    this._id = data.id;
    this._name = data.name;
    this._description = data.description ?? null;
    this._date = data.date;
    this._location = data.location;
    this._maxGuests = data.maxGuests;
    this._isActive = data.isActive;
    this._createdAt = data.createdAt;
    this._updatedAt = data.updatedAt;
  }
  get id() {
    return this._id;
  }
  get name() {
    return this._name;
  }
  get description() {
    return this._description;
  }
  get date() {
    return this._date;
  }
  get location() {
    return this._location;
  }
  get maxGuests() {
    return this._maxGuests;
  }
  get isActive() {
    return this._isActive;
  }
  get createdAt() {
    return this._createdAt;
  }
  get updatedAt() {
    return this._updatedAt;
  }

  set name(value: string) {
    if (value.trim().length < 3) throw new Error("Nome deve ter ao menos 3 caracteres ");
    this._name = value.trim();
  }

  set description(value: string | null) {
    this._description = value;
  }

  set date(value: Date) {
    if (value < new Date()) throw new Error("Data do evento não pode ser no passado");
    this._date = value;
  }

  set location(value: string) {
    if (value.trim().length < 3) throw new Error("Local inválido");
    this._location = value.trim();
  }

  set isActive(value: boolean) {
    this._isActive = value;
  }

  isUpcoming(): boolean {
    return this._date > new Date();
  }

  deactive(): void {
    this._isActive = false;
  }
  toJSON() {
    return {
      id: this._id,
      name: this._name,
      description: this._description,
      date: this._date,
      location: this._location,
      maxGuests: this._maxGuests,
      isActive: this._isActive,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
    };
  }
}
