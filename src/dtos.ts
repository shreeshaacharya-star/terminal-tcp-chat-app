import { Message, Group, User } from './models';

type Method = 'GET' | 'POST';

export interface BaseRequestDTO {
  method: Method;
  resource: string;
  requestId: string;
}
export interface RequestDTO<
  T extends Method,
  R extends string,
  D extends Record<string, any>
> extends BaseRequestDTO {
  method: T;
  resource: R;
  username: string;
  data: D;
}

export type CreateUserDTO = RequestDTO<'POST', 'user', { userName: string }>;

export type GETUserDTO = RequestDTO<'GET', 'user', { userName: string }>;

export type CreateMessageDTO = RequestDTO<
  'POST',
  'message',
  {
    groupId: string;
    text: string;
  }
>;

export type GETMessageDTO = RequestDTO<
  'GET',
  'message',
  {
    messageId: string;
  }
>;

export type CreateGroupDTO = RequestDTO<
  'POST',
  'group',
  {
    name: string;
    memberIds: string[];
  }
>;

export type GETGroupDTO = RequestDTO<'GET', 'group', { groupId: string }>;

// --------------

export interface ErrorResponseDTO {
  status: 'error';
  message: string;
  requestId: string;
}

export interface BaseResponseDTO {
  requestId: string;
  status: 'success' | 'error';
}

export interface SuccessResponseDTO<T> extends BaseResponseDTO {
  status: 'success';
  data: T;
}

export interface ErrorResponseDTO extends BaseResponseDTO {
  status: 'error';
  message: string;
}

export type CreateUserResponseDTO = SuccessResponseDTO<{
  userName: string;
  id: string;
}>;

export type GetUserResponseDTO = SuccessResponseDTO<
  { id: string; userName: string }[]
>;

export type CreateMessageResponseDTO = SuccessResponseDTO<{
  text: string;
  sender: string;
  recipient: string;
}>;

export type GetMessageResponseDTO = SuccessResponseDTO<
  {
    messageId: string;
    text: string;
    sender: string;
    recipient: string;
  }[]
>;

export type CreateGroupResponseDTO = SuccessResponseDTO<{
  groupId: string;
  name: string;
}>;

export type GETGroupResponseDTO = SuccessResponseDTO<
  {
    groupId: string;
    name: string;
    memberIds: string[];
  }[]
>;
