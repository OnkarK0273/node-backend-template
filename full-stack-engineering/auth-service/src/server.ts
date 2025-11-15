import app from "./app.ts";
import { Config } from "./config/index.ts";
import logger from "./config/logger.ts";

const startServer = () => {
  const PORT = Config.PORT;
  try {
    app.listen(PORT, () => {
      logger.info("server listing on port", { port: PORT });
      logger.warn("server is started");
    });
  } catch (error) {
    console.error(error);
    logger.error("error", { error: error });
    process.exit(1);
  }
};

startServer();
