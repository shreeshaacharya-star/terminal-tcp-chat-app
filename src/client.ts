import net from "net";
import type { GetUserDto } from "./dtos";

// Server details
const HOST = "127.0.0.1";
const PORT = 3099;

// Create a new TCP socket
const client = new net.Socket();

// Connect to the server
client.connect(PORT, HOST, () => {
  console.log(`Connected to server at ${HOST}:${PORT}`);

  // Send a message to the server
  client.write("Hello from the Shreesha!");
});

// Listen for data from the server
client.on("data", (data) => {
  console.log(`Received from server: ${data.toString().trim()}`);

  // Close the connection after receiving the response
  // client.end();
});

// Handle connection end
client.on("end", () => {
  console.log("Disconnected from server");
});

// Handle errors
client.on("error", (err) => {
  console.error("Client error:", err.message);
});

const getUserDTO: GetUserDto = {
  type: "GET",
  resource: "user",
  data: {
    username: "Manikanta",
  },
  username: "Manikanta",
  requestId: "12345",
};
client.write(JSON.stringify(getUserDTO));
