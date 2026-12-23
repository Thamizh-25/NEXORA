
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://nexora-ten-self.vercel.app"
    ]
}));

app.use(express.json());

// Supabase PostgreSQL connection
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    },
    max: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000
});

// Handle unexpected database errors
pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL error:", error);
});

// Home API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to NEXORA API!",
        status: "Server is running"
    });
});

// REGISTER API
app.post("/api/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate required fields
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        const trimmedName = name.trim();
        const trimmedEmail = email.trim().toLowerCase();

        if (trimmedName.length > 50) {
            return res.status(400).json({
                success: false,
                message: "Name cannot exceed 50 characters."
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters."
            });
        }

        // Hash password before storing
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user into Supabase PostgreSQL
        const result = await pool.query(
            `INSERT INTO public.users (name, email, password)
             VALUES ($1, $2, $3)
             RETURNING id, name, email`,
            [trimmedName, trimmedEmail, hashedPassword]
        );

        const newUser = result.rows[0];

        return res.status(201).json({
            success: true,
            message: "Account created successfully! You can now sign in.",
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to create account. Please try again."
        });
    }
});

// LOGIN API
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        const trimmedEmail = email.trim().toLowerCase();

        // Find user in PostgreSQL
        const result = await pool.query(
            `SELECT id, name, email, password
             FROM public.users
             WHERE email = $1`,
            [trimmedEmail]
        );

        const user = result.rows[0];

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "No account found with this email."
            });
        }

        // Compare entered password with stored hash
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Incorrect password. Please try again."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Login successful! Welcome to NEXORA.",
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });
    }
});

// Start server only after checking database connection
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await pool.query("SELECT 1");

        console.log("Supabase PostgreSQL connected successfully!");

        app.listen(PORT, () => {
            console.log("--------------------------------");
            console.log(" NEXORA Backend Server Started");
            console.log(` Server running on port ${PORT}`);
            console.log("--------------------------------");
        });

    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
}

startServer();
