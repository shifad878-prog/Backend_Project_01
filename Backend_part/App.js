
import express from "express";
import dotenv from "dotenv";
import Routes from "./Routes/userRoutes.js";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(express.json());

app.use("/api/users", Routes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

