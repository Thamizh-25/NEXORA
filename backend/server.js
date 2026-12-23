
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const app = express();

// ========================================
// MIDDLEWARE
// ========================================

const allowedOrigins = [
    process.env.FRONTEND_URL || "https://nexora-ten-self.vercel.app",
    "http://localhost:5173"
];

app.use(cors({
    origin: allowedOrigins
}));

app.use(express.json());

// ========================================
// JSON FILE STORAGE
// ========================================

const usersFile = path.join(__dirname, "users.json");

// Read registered users
const readUsers = () => {
    try {
        if (!fs.existsSync(usersFile)) {
            fs.writeFileSync(usersFile, "[]");
        }

        return JSON.parse(
            fs.readFileSync(usersFile, "utf8")
        );
    } catch (error) {
        console.error("Error reading users:", error);
        throw error;
    }
};

// Save registered users
const saveUsers = (users) => {
    fs.writeFileSync(
        usersFile,
        JSON.stringify(users, null, 2)
    );
};

// ========================================
// HOME / HEALTH CHECK API
// ========================================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to NEXORA API!",
        status: "Server is running"
    });
});

// ========================================
// REGISTER API
// ========================================

app.post("/api/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        const trimmedName = name.trim();
        const trimmedEmail = email.trim().toLowerCase();

        if (!trimmedName) {
            return res.status(400).json({
                success: false,
                message: "Please enter your name."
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

        const users = readUsers();

        const existingUser = users.find(
            user => user.email === trimmedEmail
        );

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists."
            });
        }

        // Hash password before storing
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: Date.now(),
            name: trimmedName,
            email: trimmedEmail,
            password: hashedPassword
        };

        users.push(newUser);
        saveUsers(users);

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

        return res.status(500).json({
            success: false,
            message: "Unable to create account. Please try again."
        });
    }
});

// ========================================
// LOGIN API
// ========================================

app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        const trimmedEmail = email.trim().toLowerCase();

        const users = readUsers();

        const user = users.find(
            u => u.email === trimmedEmail
        );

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

// ========================================
// START SERVER
// ========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log("--------------------------------");
    console.log(" NEXORA Backend Server Started");
    console.log(` Server running on port ${PORT}`);
    console.log("--------------------------------");
});
