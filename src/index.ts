// Node core
import path from "path";

// Third-party packages
import express, { json, urlencoded } from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
dotenv.config();

// Internal modules
import connectDB from "./config/connectDB";
import logger from "./middleware/logger";
import { Authenticate } from "./middleware/auth";
import { checkApiKey } from "./middleware/apiKey";
import { notFound, errorHandler } from "./middleware/error";
import { setupSwagger } from "./swaggerConfig";

// Routers
import mainRouter from "./routes/main";
import authRouter from "./routes/auth";
import booksRouter from "./routes/books";
import authorsRouter from "./routes/authors";
import usersRouter from "./routes/users";

// App setup
const app = express();
const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || "localhost";

// Core middleware
app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(helmet());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// Database
connectDB(process.env.MONGO_URI!);

// Swagger docs
setupSwagger(app);

// Logging
app.use(logger);

// API key validation
app.use(checkApiKey);

// Public routes
app.use("/auth", authRouter);
app.use("/", mainRouter);

// Authentication
app.use(Authenticate);

// Protected routes
app.use("/books", booksRouter);
app.use("/authors", authorsRouter);
app.use("/users", usersRouter);

// Error handlers
app.use(errorHandler);
app.use(notFound);

// Server
app.listen(port, () => {
  console.log(`Server running at http://${host}:${port}`);
});
