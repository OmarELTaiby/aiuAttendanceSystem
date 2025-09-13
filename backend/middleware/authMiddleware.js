// authMiddleware.js
export default function (req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ message: "Not authorized" });
  }
  next();  // Proceed to the next middleware or route handler
}

