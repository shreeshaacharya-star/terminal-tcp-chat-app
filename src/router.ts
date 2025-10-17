/**
 * Router will maintain the mapping of resources to their handler methods to ensure we
 * can perform the CRUD operations on them using proper methods.
 */

import { Socket } from "net";
import { Server } from "./server";
import type { GetUserDto, ErrorResponseDTO, GetUserResponseDTO } from "./dtos";

export const router = {
  user: {
    GET: (server: Server, socket: Socket, requestDto: GetUserDto) => {
      // extract the user name, whose details we need to fetch and return
      const username = requestDto.data.username;
      const users = server.users;
      const user = users.find((usr) => usr.userName === username);
      if (!user) {
        // please write back an error response DTO
        const errorResponseDTO: ErrorResponseDTO = {
          status: "error",
          requestId: requestDto.requestId,
          message: `Requested user ${username} does not exist!`,
        };
        socket.write(JSON.stringify(errorResponseDTO));
      } else {
        const response: GetUserResponseDTO = {
          data: { username },
          status: "success",
          requestId: requestDto.requestId,
        };
        socket.write(JSON.stringify(response));
      }
    },
  },
};
