import express from 'express';
import dotenv from "dotenv";
import cors from "cors";
import notesRouter from './routes/notesRouter.js';
import {dbConfig} from "../config/db.js";

dotenv.config();

const PORT = process.env.PORT || 3001;
const app = express();

dbConfig()
app.use(express.json());
app.use(cors());

app.use("/api/notes", notesRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
