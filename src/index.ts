import express from 'express'
import dotenv from 'dotenv'
import 'reflect-metadata'
import connectDB from './config/db.ts'
import authRoutes from './routes/authRoutes.ts'
import userRoutes from './routes/userRoutes.ts'
import recipeRoutes from './routes/recipeRoutes.ts'
import { errorMiddleware } from './middlewares/errorMiddleware.ts'
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from './constants/messages.ts'
import { logSuccess } from './services/successMessageLogger.ts'
import { ENV } from "./config/index.ts";
import './models/index.ts'

dotenv.config()
const PORT = ENV.PORT

const app = express()
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/users', userRoutes)
app.use('/recipes', recipeRoutes)

app.use(errorMiddleware)

const startServer = async () => {
  try {
    await connectDB();
    logSuccess(SUCCESS_MESSAGES.CONNECTED_TO_DB);

    app.listen(PORT, () => {
      console.log(`http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error(ERROR_MESSAGES.SERVER_FAILED, err);
    process.exit(1);
  }
};

startServer();