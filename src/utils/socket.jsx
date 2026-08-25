import io from "socket.io-client";
import { BASE_URL } from "./constants";
const createSocketConnectio = () => {
  return io(BASE_URL);
};
export default createSocketConnectio;
