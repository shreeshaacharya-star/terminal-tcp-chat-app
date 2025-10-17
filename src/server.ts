import net from 'net';
import { User, Group } from './models';
import { BaseRequestDTO, ErrorResponseDTO, RequestDTO } from './dtos';
import { RequestHandler, router } from './router';

/**
 * Server class encapsulates the chat server implementation
 * It is essentially need to be a singleton.
 */

export class Server {
  users: User[] = [new User('1', 'nshebbar')];
  groups: Group[] = [];
  port: number = 3099;
  server: net.Server;

  constructor(port?: number) {
    if (port) {
      this.port = port;
    }

    this.server = net.createServer((socket) => {
      console.log('Client connected:', socket.remoteAddress, socket.remotePort);

      // Handle incoming data from the client
      socket.on('data', (data) => {
        const message = data.toString().trim();
        console.log('Server received: ', message);
        // Parse this json and get the DTO object.
        try {
          const requestDTO = JSON.parse(message) as BaseRequestDTO;
          // call on to the handler
          const handlerTable = router[requestDTO.resource];
          const handler = handlerTable[requestDTO.method];
          handler(this, socket, requestDTO);
        } catch {
          const errorDTO: ErrorResponseDTO = {
            requestId: '0', //TODO: need to return proper id
            status: 'error',
            message: 'Something went wrong at server!',
          };
          socket.write(JSON.stringify(errorDTO));
        }
        // extract the type, and resoure and figure out the handler to call
        // invoke the handler.
      });

      // Handle client disconnection
      socket.on('end', () => {
        console.log('Client disconnected.');
      });

      // Handle errors
      socket.on('error', (err) => {
        console.error('Socket error:', err.message);
      });
    });
  }

  /**
   * This will start off a net based server instance
   */
  start() {
    // Start listening
    this.server.listen(this.port, '0.0.0.0', () => {
      console.log(`TCP server is running on port ${this.port}`);
    });
  }
}

const chatServer = new Server();
chatServer.start();
