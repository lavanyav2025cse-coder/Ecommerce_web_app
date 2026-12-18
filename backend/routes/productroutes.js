const express = require("express");
const router = express.Router();

const db = require("../db");

// Get all products
router.get("/", (req, res) => {
    const sql = "SELECT * FROM products ORDER BY id DESC";

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: "Failed to fetch products"
            });
        }

        res.json({
            success: true,
            products: results
        });
    });
});

// Get one product
router.get("/:id", (req, res) => {
    const { id } = req.params;

    const sql = "SELECT * FROM products WHERE id = ?";

    db.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to fetch product"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.json({
            success: true,
            product: results[0]
        });
    });
});

// Add a product
router.post("/", (req, res) => {
    const { name, description, price, image, stock } = req.body;

    if (!name || !price) {
        return res.status(400).json({
            success: false,
            message: "Product name and price are required"
        });
    }

    const sql = `
        INSERT INTO products
        (name, description, price, image, stock)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, description || "", price, image || "", stock || 0],
        (err, result) => {
            if (err) {
                console.error(err);

                return res.status(500).json({
                    success: false,
                    message: "Failed to add product"
                });
            }

            res.status(201).json({
                success: true,
                message: "Product added successfully",
                productId: result.insertId
            });
        }
    );
});

// Delete a product
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM products WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to delete product"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.json({
            success: true,
            message: "Product deleted successfully"
        });
    });
});

module.exports = router;