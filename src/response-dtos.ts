import type { Group, Message, User } from "./models";
import type { ResourceType } from "./request-dtos";

export type Status = "success" | "error";
type GetUserResponseData = { user: User };
type GetGroupResponseData = { group: Group };
type GetMessageResponseData = { groupId: number; messages: Message[] };
type GetGroupNameResponseData = { groupId: number; groupName: string }[];

type NewUserData = { newUser: User };
type NewMessageData = {
  serderId: number;
  receiverGroupId: number;
  text: string;
  time: Date;
};
type NewGroupData = { groupId: number; groupName: string };

export type BaseResponseData =
  | GetUserResponseData
  | GetGroupResponseData
  | GetMessageResponseData
  | GetGroupNameResponseData
  | NewUserData
  | NewMessageData
  | NewGroupData
  | undefined;

export type BaseResponseDto<
  S extends Status,
  R extends ResourceType,
  D extends BaseResponseData = undefined
> = {
  status: S;
  requestId: number | undefined;
  resource: R;
  message: string;
} & (D extends undefined ? {} : { data: D });
