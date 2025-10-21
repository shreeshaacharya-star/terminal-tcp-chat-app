export type DtoType = "GET" | "POST";
export type ResourceType = "user" | "message" | "group";

export type GetUserOrUserGroupNameData = { userId: number };
export type GetMessageOrGroupData = { groupId: number };

export type PostUserData = { username: string };
export type PostMessageData = {
  serderId: number;
  receiverGroupId: number;
  text: string;
  time: Date;
};
export type PostGroupData = { memberIds: number[]; groupName?: string };

export type BaseRequestData =
  | GetUserOrUserGroupNameData
  | GetMessageOrGroupData
  | PostUserData
  | PostMessageData
  | PostGroupData;

export type BaseRequestDto<
  T extends DtoType,
  R extends ResourceType,
  D extends BaseRequestData | undefined = undefined
> = {
  type: T;
  resource: R;
  requestId: number;
} & (D extends undefined ? {} : { data: D });

// --- USER RESOURCE DTO ---
export type GetUserDto = BaseRequestDto<
  "GET",
  "user",
  GetUserOrUserGroupNameData
>;
export type GetAllUserDto = BaseRequestDto<"GET", "user">;
export type PostUserDto = BaseRequestDto<"POST", "user", PostUserData>;

// --- MESSAGE RESOURCE DTO ---
export type GetMessageDto = BaseRequestDto<
  "GET",
  "message",
  GetMessageOrGroupData
>;
export type PostMessageDto = BaseRequestDto<"POST", "message", PostMessageData>;

// --- GROUP RESOURCE DTO ---
export type GetGroupNameDto = BaseRequestDto<
  "GET",
  "group",
  GetUserOrUserGroupNameData
>;
export type GetGroupDto = BaseRequestDto<"GET", "group", GetMessageOrGroupData>;
export type PostGroupDto = BaseRequestDto<"POST", "group", PostGroupData>;
