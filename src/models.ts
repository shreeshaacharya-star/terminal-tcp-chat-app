import { Socket } from 'net';

export class User {
  constructor(id: string, userName: string, socket: Socket) {}
}

export class Message {
  constructor(id: string, text: string, sender: User, receiver: Group) {}
}

export class Group {
  constructor(id: string, name: string) {}
}
