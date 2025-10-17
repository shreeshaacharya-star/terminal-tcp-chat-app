import { Message, Group, User } from "./models";

type DTOType = "GET" | "POST" | "DELETE" | "UPDATE";

export interface BaseRequestDto<T extends DTOType, R extends string, D> {
  username: string;
  authToken?: string;
  requestId: string;
  type: T;
  resource: R;
  data: D;
}

export interface CreateUserDto
  extends BaseRequestDto<"POST", "user", { username: string }> {}
export interface GetUserDto
  extends BaseRequestDto<"GET", "user", { username: string }> {}

export interface CreateMessageDto
  extends BaseRequestDto<
    "POST",
    "message",
    { groupId: string; text: string }
  > {}
export interface GetMessageDto
  extends BaseRequestDto<"GET", "message", { groupId: string }> {}

export interface CreateGroupDto
  extends BaseRequestDto<"POST", "group", { groupId: string; text: string }> {}
export interface GetGroupDto
  extends BaseRequestDto<"GET", "group", undefined> {}

// --------------

export type BaseResponseDto =
  | { status: "success"; data: {} }
  | { status: "error"; message: string };

export interface ErrorResponseDTO {
  status: "error";
  message: string;
  requestId: string;
}
export interface RequestId {
  requestId: string;
}

export type CreateUserResponseDTO =
  | ({
      status: "success";
      data: {
        username: string;
      };
    } & RequestId)
  | ErrorResponseDTO;

export type GetUserResponseDTO =
  | ({
      status: "success";
      data: {
        username: string;
      };
    } & RequestId)
  | ErrorResponseDTO;

export type CreateMessageResponseDTO =
  | ({
      status: "success";
    } & RequestId)
  | ErrorResponseDTO;

export type GetMessageResponseDTO =
  | ({
      status: "success";
      data: {
        groupId: string;
        messages: Message[];
      };
    } & RequestId)
  | ErrorResponseDTO;

export type CreateGroupResponseDTO =
  | ({
      status: "success";
      data: {
        groupId: string;
        groupName: string;
      };
    } & RequestId)
  | ErrorResponseDTO;

export type GETGroupResponseDTO =
  | ({
      status: "success";
      data: {
        groups: Group[];
      };
    } & RequestId)
  | ErrorResponseDTO;
