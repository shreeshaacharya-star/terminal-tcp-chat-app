import { Socket } from 'net';

abstract class Identifiable {
  get id(): string {
    return this.identifier;
  }
  constructor(private identifier: string) {}
}
export class User extends Identifiable {
  constructor(
    identifier: string,
    public userName: string,
    public socket?: Socket
  ) {
    super(identifier);
  }
}

export class Message extends Identifiable {
  constructor(
    identfier: string,
    public text: string,
    public sender: User,
    public receiver: Group
  ) {
    super(identfier);
  }
}

export class Group extends Identifiable {
  messages: Message[] = [];
  constructor(identifier: string, private name: string) {
    super(identifier);
  }

  getMessages(): Message[] {
    return this.messages;
  }

  addMessage(message: Message) {
    this.messages.push(message);
  }

  getName(): string {
    return this.name;
  }
}
