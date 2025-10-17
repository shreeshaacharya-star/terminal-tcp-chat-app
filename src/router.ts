/**
 * Router will maintain the mapping of resources to their handler methods to ensure we
 * can perform the CRUD operations on them using proper methods.
 */

import { Socket } from 'net';
import { Server } from './server';
import {
  GETUserDTO,
  ErrorResponseDTO,
  GetUserResponseDTO,
  CreateUserDTO,
  CreateUserResponseDTO,
} from './dtos';
import { User } from './models';

type RequestHandler = (
  server: Server,
  socket: Socket,
  requestDto: unknown
) => void;

type Method = 'GET' | 'POST';

type MethodTable = { [key in Method]: RequestHandler };
type Router = { [key: string]: MethodTable };

export const router: Router = {
  user: {
    GET: (server: Server, socket: Socket, requestDto: unknown) => {
      // extract the user name, whose details we need to fetch and return
      const dto = requestDto as GETUserDTO;
      const username = dto.data.userName;

      const users = server.users;

      // check if username is empty, if so we will return all users.
      if (username === '') {
        const response: GetUserResponseDTO = {
          data: users,
          status: 'success',
          requestId: dto.requestId,
        };
        socket.write(JSON.stringify(response));
        return;
      }

      const user = users.find((usr) => usr.userName === username);
      if (!user) {
        // please write back an error response DTO
        const errorResponseDTO: ErrorResponseDTO = {
          status: 'error',
          requestId: dto.requestId,
          message: `Requested user ${username} does not exist!`,
        };
        socket.write(JSON.stringify(errorResponseDTO));
      } else {
        const response: GetUserResponseDTO = {
          data: [{ userName: username, id: user.id }],
          status: 'success',
          requestId: dto.requestId,
        };
        socket.write(JSON.stringify(response));
      }
    },
    POST: (server: Server, socket: Socket, requestDto: unknown) => {
      // extract the user name, whose details we need to fetch and return
      const dto = requestDto as CreateUserDTO;
      const username = dto.data.userName;
      const users = server.users;
      const user = users.find((usr) => usr.userName === username);
      if (!user) {
        const newUser = new User(crypto.randomUUID(), username, socket);
        server.users.push(newUser);
        const responseDTO: CreateUserResponseDTO = {
          status: 'success',
          requestId: dto.requestId,
          data: {
            id: newUser.id,
            userName: newUser.userName,
          },
        };
        socket.write(JSON.stringify(responseDTO));
      } else {
        // user already exist!
        const errorResponseDTO: ErrorResponseDTO = {
          status: 'error',
          requestId: dto.requestId,
          message: `Requested user ${username} already exists!`,
        };

        socket.write(JSON.stringify(errorResponseDTO));
      }
    },
  },
};
