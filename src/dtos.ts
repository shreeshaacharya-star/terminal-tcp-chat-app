import { Message, Group, User } from './models';

export interface DTOBase {
  username: string;
  authToken?: string;
  requestId: string;
}

export interface CreateUserDTO extends DTOBase {
  type: 'POST';
  resource: 'user';
  data: {
    username: string;
  };
}

export interface GETUserDTO extends DTOBase {
  type: 'GET';
  resource: 'user';
  data: {
    username: string;
  };
}

export interface CreateMessageDTO extends DTOBase {
  type: 'POST';
  resource: 'message';
  data: {
    groupId: string;
    text: string;
  };
}

export interface GETMessageDTO extends DTOBase {
  type: 'GET';
  resource: 'message';
  data: {
    groupId: string;
  };
}

export interface CreateGroupDTO extends DTOBase {
  type: 'POST';
  resource: 'group';
  data: {
    groupId: string;
    text: string;
  };
}

export interface GETGroupDTO extends DTOBase {
  type: 'GET';
  resource: 'group';
}

// --------------

export interface ErrorResponseDTO {
  status: 'error';
  message: string;
  requestId: string;
}
export interface RequestId {
  requestId: string;
}

export type CreateUserResponseDTO =
  | ({
      status: 'success';
      data: {
        username: string;
      };
    } & RequestId)
  | ErrorResponseDTO;

export type GetUserResponseDTO =
  | ({
      status: 'success';
      data: {
        username: string;
      };
    } & RequestId)
  | ErrorResponseDTO;

export type CreateMessageResponseDTO =
  | ({
      status: 'success';
    } & RequestId)
  | ErrorResponseDTO;

export type GetMessageResponseDTO =
  | ({
      status: 'success';
      data: {
        groupId: string;
        messages: Message[];
      };
    } & RequestId)
  | ErrorResponseDTO;

export type CreateGroupResponseDTO =
  | ({
      status: 'success';
      data: {
        groupId: string;
        groupName: string;
      };
    } & RequestId)
  | ErrorResponseDTO;

export type GETGroupResponseDTO =
  | ({
      status: 'success';
      data: {
        groups: Group[];
      };
    } & RequestId)
  | ErrorResponseDTO;
