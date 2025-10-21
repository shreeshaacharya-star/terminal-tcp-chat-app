import type { Socket } from "net";

export class User {
  constructor(
    private _id: number,
    private _username: string,
    private _socket: Socket
  ) {}

  public get id(): number {
    return this._id;
  }

  public get username(): string {
    return this._username;
  }

  public get socket(): Socket {
    return this._socket;
  }
}

export class Message {
  constructor(
    private _id: number,
    private _from: User,
    private _to: Group,
    private _text: string,
    private _time: Date
  ) {}

  public get id(): number {
    return this._id;
  }

  public get from(): User {
    return this._from;
  }

  public get to(): Group {
    return this._to;
  }

  public get text(): string {
    return this._text;
  }

  public get time(): Date {
    return this._time;
  }
}

export class Group {
  constructor(
    private _id: number,
    private _members: User[],
    private _messages: Message[],
    private _groupname?: string
  ) {}

  public get id(): number {
    return this._id;
  }

  public get members(): User[] {
    return this._members;
  }

  public get messages(): Message[] {
    return this._messages;
  }

  public getGroupName(userId: number): string {
    if (this._groupname) {
      return this._groupname;
    }

    const otherMemberName = this._members
      .filter((member) => userId !== member.id)
      .at(0)?.username;
    return otherMemberName ?? "No other Member";
  }
}
