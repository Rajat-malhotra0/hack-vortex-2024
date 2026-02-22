const jwt = require('jsonwebtoken');

const ensureAuthenticated = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        console.log("No Authorization Header");
        return res.status(401).json({ message: "Unauthorized, no JWT token provided" });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
        console.log("Token missing in Authorization header");
        return res.status(401).json({ message: "Unauthorized, token missing" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("Decoded JWT:", decoded);
        req.user = decoded;
        next();
    } catch (err) {
        console.log("Error in JWT verification:", err);
        return res.status(401).json({ message: "Unauthorized, invalid JWT token" });
    }
};

module.exports = ensureAuthenticated;
