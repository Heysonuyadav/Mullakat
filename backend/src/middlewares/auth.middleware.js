import jwt from "jsonwebtoken";
import config from "../config/config.js";
import { findOneUser } from  "../dao/user.dao.js";

export async function authMiddleware(req, res, next) {
    const token = req.cookies?.token;
    console.log("TOKEN:", token);


    if (!token) {
        return res.status(401).json({
            message: "Unauthorized access ,please login first"
        });
    }

    try {
       const decoded = jwt.verify(token, config.api_secret);

         console.log("Decoded JWT:", decoded);
        const user = await findOneUser({ _id: decoded._id });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        req.user = user;
        next();
    } catch (err) {
        console.error("JWT Error:", err);
        return res.status(401).json({
            message: "Invalid token, please login again"
        });
    }
}