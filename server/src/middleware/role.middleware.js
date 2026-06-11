const roleMiddleware = (allowedRoles = []) => {
  return (req, res, next) => {
    // safety check (JWT middleware ke baad hi chalega)
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        message: "Unauthorized: user role not found",
      });
    }

    // role check
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied: insufficient permissions",
      });
    }

    // role allowed → continue
    next();
  };
};

export default roleMiddleware;
//role checking middleware