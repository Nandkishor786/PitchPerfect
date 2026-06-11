import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // token present hai?
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];

    // token verify
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // user info attach to request
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export default authMiddleware;
///“Checks JWT, verifies user, and attaches user info to request.”
//kaun user hai, login hai ya nahi,
// aur protected routes kaise secure hote hain.

//signup/login ke bad user ko verify karna kya ye sahi hai just like security gaurd check id card(token) for entering