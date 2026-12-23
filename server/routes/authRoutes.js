
const express = require("express");
const router = express.Router();

const pool = require("../db");
const auth = require("../middleware/authMiddleware");

const {
    register,
    login
} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);

// Protected profile route
router.get("/profile", auth, async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT id, name, email, role, created_at
             FROM users WHERE id = $1`,
            [req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        res.status(200).json(result.rows[0]);

    } catch (error) {
        res.status(500).json({
            error: "Internal server error"
        });
    }
});

module.exports = router;
