import type { Request, Response, NextFunction } from "express";
import { firebaseAuth } from "../firebase.js";
import { pool } from "../db.js";

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
    // 1. Read the token from the header: "Authorization: Bearer <token>"
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (!token) {
        res.status(401).json({ error: "Not signed in" });
        return;
    }

    // 2. Check the token is real (signed by Google, not expired, for our project)
    let decoded;
    try {
        decoded = await firebaseAuth.verifyIdToken(token);
    } catch {
        res.status(401).json({ error: "Invalid token" });
        return;
    }

    // 3. Find the user in our database, or create them on their first visit
    let result = await pool.query("SELECT * FROM users WHERE firebase_uid = $1", [decoded.uid]);
    if (result.rows.length === 0) {
        result = await pool.query(
            "INSERT INTO users (firebase_uid, email, name, photo_url) VALUES ($1, $2, $3, $4) RETURNING *",
            [decoded.uid, decoded.email, decoded.name, decoded.picture],
        );
    }

    // 4. Pass the user on to the route
    res.locals.user = result.rows[0];
    next();
}