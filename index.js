import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import messageRoutes from "./routes/message.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.use("/api/messages", messageRoutes);

// HEALTH CHECK 
app.get("/health", (req, res) => {
  res.json({ status: "API is running" });
});

// MIDDLEWARE D’ERREUR 
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
