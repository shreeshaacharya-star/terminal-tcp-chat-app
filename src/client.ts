import net from "net";
import {
  BaseRequestDTO,
  BaseResponseDTO,
  CreateUserDTO,
  GETUserDTO,
  GetUserResponseDTO,
} from "./dtos";

type RequestID = string;

const requestHistory: Record<
  RequestID,
  {
    resolve: (value: any) => void;
    reject: (reason?: any) => void;
  }
> = {};

const delay = (millisecs = 1000) =>
  new Promise((resolve, reject) => setTimeout(resolve, millisecs));
// Server details
const HOST = "127.0.0.1";
const PORT = 3099;

let requestId = 0;

// Create a new TCP socket
const client = new net.Socket();

// Connect to the server
client.connect(PORT, HOST, () => {
  console.log(`Connected to server at ${HOST}:${PORT}`);

  // Send a message to the server
  // client.write('Hello from the client!');
});

// Listen for data from the server
client.on("data", (data) => {
  // console.log(`Received from server: ${data.toString().trim()}`);

  try {
    const jsonStr = data.toString().trim();
    const responseDTO = JSON.parse(jsonStr);
    if ((responseDTO as BaseResponseDTO).requestId !== undefined) {
      // get the promise's resolve
      const entry = requestHistory[(responseDTO as BaseResponseDTO).requestId];
      if (entry) {
        const { resolve, reject } = entry;

        if ((responseDTO as BaseResponseDTO).status === "success") {
          resolve(responseDTO);
        } else {
          reject(responseDTO);
        }
      }
      delete requestHistory[(responseDTO as BaseResponseDTO).requestId];
    }
  } catch {
    console.error("Invalid response received from server!");
  }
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

// send a get user request.
const getUserRequestDTO: GETUserDTO = {
  requestId: String(requestId++),
  method: "GET",
  resource: "user",
  data: { userName: "nshebbar" },
  username: "nshebbar",
};
sendRequest(getUserRequestDTO).then((value: unknown) => {
  const response = value as GetUserResponseDTO;
  console.log(response.data);
});

// try to create a user
const createUserDTO: CreateUserDTO = {
  requestId: String(requestId++),
  method: "POST",
  resource: "user",
  data: { userName: "krishanu" },
  username: "nshebbar",
};
// sendRequest(createUserDTO);
// sendRequest(createUserDTO)
//   .then((value) => {
//     const response = value as GetUserResponseDTO;
//     console.log(response.data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// Get all users
const allUsersRequest: GETUserDTO = {
  requestId: "100", //String(requestId++),
  method: "GET",
  resource: "user",
  data: { userName: "" },
  username: "nshebbar",
};

// sendRequest(allUsersRequest);
// sendRequest(allUsersRequest)
//   .then((value) => {})
//   .catch((error) => {
//     console.log(error);
//   });

async function sendRequest<T extends object>(request: T) {
  // await delay(5000);
  client.write(JSON.stringify(request));
  return new Promise((resolve, reject) => {
    requestHistory[(request as BaseRequestDTO).requestId] = {
      resolve,
      reject,
    };
  });
}
