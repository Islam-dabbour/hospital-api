import express from "express";
import db from "../db.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM patients ORDER BY id");
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const { name, age, department } = req.body;
        const result = await db.query(
            "INSERT INTO patients (patientname, age, department) VALUES ($1, $2, $3) RETURNING *",
            [name, Number(age), department]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const result = await db.query("DELETE FROM patients WHERE id = $1", [req.params.id]);

        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Patient not found" });
        }

        res.json({ message: "Patient deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;

