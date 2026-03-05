export class GuestEntity {
  private _id: string;
  private _name: string;
  private _email: string;
  private _phone: string | null;
  private _inviteCode: string;
  private _eventId: string;
  private _createdAt: Date;
  private _updatedAt: Date;

  constructor(data: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    inviteCode: string;
    eventId: string;
    createdAt: Date;
    updatedAt: Date;
  }) {
    this._id = data.id;
    this._name = data.name;
    this._email = data.email;
    this._phone = data.phone ?? null;
    this._inviteCode = data.inviteCode;
    this._eventId = data.eventId;
    this._createdAt = data.createdAt;
    this._updatedAt = data.updatedAt;
  }

  get id() {
    return this._id;
  }
  get name() {
    return this._name;
  }
  get email() {
    return this._email;
  }
  get phone() {
    return this._phone;
  }
  get inviteCode() {
    return this._inviteCode;
  }
  get eventId() {
    return this._eventId;
  }
  get createdAt() {
    return this._createdAt;
  }
  get updatedAt() {
    return this._updatedAt;
  }

  set name(value: string) {
    if (value.trim().length < 2) throw new Error("O nome deve ter ao menos 2 caracteres");
    this._name = value.trim();
  }

  set phone(value: string | null) {
    this._phone = value;
  }

  getInviteLink(baseUrl: string): string {
    return `${baseUrl}/invite/${this._inviteCode}`;
  }

  toJSON() {
    return {
      id: this._id,
      name: this._name,
      email: this._email,
      phone: this._phone,
      inviteCode: this._inviteCode,
      eventId: this._eventId,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
    };
  }
}
