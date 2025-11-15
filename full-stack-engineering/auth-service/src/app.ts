import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import type { HttpError } from "http-errors";
import logger from "./config/logger.ts";
import createHttpError from "http-errors";

const app = express();

app.get("/", (req, res) => {
  const err = createHttpError(404, "you can not access this route");
  throw err;
  res.send("welcome to auth server");
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((error: HttpError, req: Request, res: Response, next: NextFunction) => {
  logger.error(error.message);
  const statusCode = error.status;

  res.status(statusCode).json({
    error: [
      {
        type: error.name,
        msg: error.message,
        path: "",
        location: "",
      },
    ],
  });
});

export default app;
