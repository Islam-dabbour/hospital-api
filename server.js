import express from "express";
import cors from "cors";
import db from "./db.js";
import patientsRouter from "./routes/patients.js";

const app = express();

const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use("/api/patients", patientsRouter);


app.get("/", (req, res) => {
    res.send("Hospital API is running");
});

try {
    await db.query("SELECT 1");
    console.log("Connected to PostgreSQL");
} catch (err) {
    console.log("Database connection failed:", err.message);
}

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});