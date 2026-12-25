import jwt from "jsonwebtoken";

const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;

    next();
  } catch (error) {
    console.log("Auth Error:", error.message);
    res.status(401).json({ message: "Invalid token" });
  }
};

// ✅ Named export (for routes using { protect })
export { protect };

// ✅ Default export (for routes using authMiddleware)
export default protect;
