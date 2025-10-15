import net from 'net';
import { User, Group } from './models';

/**
 * Server class encapsulates the chat server implementation
 * It is essentially need to be a singleton.
 */

class Server {
  users: User[] = [];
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
        console.log(`Received: ${message}`);

        // Echo the message back to the client
        socket.write(`Server received: ${message}\n`);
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
    this.server.listen(this.port, () => {
      console.log(`TCP server is running on port ${this.port}`);
    });
  }
}

const chatServer = new Server();
chatServer.start();
