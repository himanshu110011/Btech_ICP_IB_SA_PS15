import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";

const port = Number(process.env.PORT ?? 5000);

try {
  await connectDatabase();
  app.listen(port, () => {
    console.log(`Angaar Labs API listening on port ${port}.`);
  });
} catch (error) {
  console.error("Failed to start the API server.", error);
  process.exitCode = 1;
}
