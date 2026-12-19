// Node core
import path from "path";

// Third-party packages
import express, { json, Router, urlencoded } from "express";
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
import { authorSearchRouter } from "./routes/authors";
import usersRouter from "./routes/users";
import { adminUserRouter } from "./routes/users";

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
setupSwagger(app);

// Logging
app.use(logger);

// API key validation
app.use(checkApiKey);

// Route groups shared by the versioned API prefixes.
const apiRouter = Router();
apiRouter.use("/auth", authRouter);
apiRouter.use("/", mainRouter);
apiRouter.use(Authenticate);
apiRouter.use("/user", adminUserRouter);
apiRouter.use("/books", booksRouter);
apiRouter.use("/author", authorSearchRouter);
apiRouter.use("/authors", authorsRouter);
apiRouter.use("/users", usersRouter);

app.use(["/api", "/v1"], apiRouter);

// Keep the original unprefixed URLs available for existing clients.
app.use("/auth", authRouter);
app.use("/", mainRouter);
app.use(Authenticate);
app.use("/user", adminUserRouter);
app.use("/books", booksRouter);
app.use("/author", authorSearchRouter);
app.use("/authors", authorsRouter);
app.use("/users", usersRouter);

// Error handlers
app.use(errorHandler);
app.use(notFound);

// Start accepting requests only after the database is available.
const startServer = async (): Promise<void> => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(port, () => {
      console.log(`Server running at http://${host}:${port}`);
    });
  } catch {
    console.error("Server startup aborted because MongoDB could not be reached.");
    process.exitCode = 1;
  }
};

void startServer();
