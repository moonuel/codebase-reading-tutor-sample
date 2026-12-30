import express from "express";
import { profileRouter } from "./routes/profile";

const app = express();
app.use(express.json());
app.use(profileRouter);

if (process.env.NODE_ENV !== "test") {
  app.listen(3000, () => {
    console.log("Sample API listening on http://localhost:3000");
  });
}

export { app };
