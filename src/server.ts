import net from "net";
import { User, Group } from "./models";
import { router } from "./router";
import type { GetUserDto } from "./dtos";

/**
 * Server class encapsulates the chat server implementation
 * It is essentially need to be a singleton.
 */

export class Server {
  users: User[] = [];
  groups: Group[] = [];
  port: number = 3099;
  server: net.Server;

  constructor(port?: number) {
    if (port) {
      this.port = port;
    }

    this.server = net.createServer((socket) => {
      console.log("Client connected:", socket.remotePort);

      // Handle incoming data from the client
      socket.on("data", (data) => {
        const message = data.toString().trim();
        // Parse this json and get the DTO object.
        const DTO: GetUserDto = JSON.parse(message);
        // extract the type, and resoure and figure out the handler to call
        // invoke the handler.
        router[DTO.resource][DTO.type](this, socket, DTO);
      });

      // Handle client disconnection
      socket.on("end", () => {
        console.log("Client disconnected.");
      });

      // Handle errors
      socket.on("error", (err) => {
        console.error("Socket error:", err.message);
      });
    });
  }

  /**
   * This will start off a net based server instance
   */
  start() {
    // Start listening
    this.server.listen(this.port, "0.0.0.0", () => {
      console.log(`TCP server is running on port ${this.port}`);
    });
  }
}

const chatServer = new Server();
chatServer.users[0] = new User("1", "Prajeeth", new net.Socket());
chatServer.start();
