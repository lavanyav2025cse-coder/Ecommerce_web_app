const express = require("express");
const cors = require("cors");

const db = require("./db");
const productRoutes = require("./routes/productroutes");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("E-Commerce Backend is Running!");
});

// Test database
app.get("/api/test-db", (req, res) => {
    db.query("SELECT 1 AS result", (err, results) => {
        if (err) {
            console.error(err);

            return res.status(500).json({
                success: false,
                message: "Database connection failed"
            });
        }

        res.json({
            success: true,
            message: "Database connection is working!",
            result: results
        });
    });
});

// Product routes
app.use("/api/products", productRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});