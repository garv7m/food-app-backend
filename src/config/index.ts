import dotenv from "dotenv";
import { ERROR_MESSAGES } from "../constants/messages";

dotenv.config();

if (!process.env.JWT_KEY) {
  console.error(ERROR_MESSAGES.JWT_UNDEFINED);
}
if (!process.env.EXPIRY_TIME) {
  console.error(ERROR_MESSAGES.EXPIRY_TIME_UNDEFINED);
}

export const ENV = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  JWT_KEY: process.env.JWT_KEY,
  EXPIRY_TIME: process.env.EXPIRY_TIME
};
