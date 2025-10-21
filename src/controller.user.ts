import type {
  BaseRequestData,
  GetUserOrUserGroupNameData,
} from "./request-dtos";
import { router, type Handler } from "./router";
import { chatServer } from "./server";

const getUserHandler = (data: GetUserOrUserGroupNameData) => {
  const user = chatServer.users.find((user) => data.userId === user.id);

  if (!user) throw new Error(`User with ID: ${data.userId} doesn't exist!`);

  return { user };
};

router.get("user", (data) => getUserHandler(data));
