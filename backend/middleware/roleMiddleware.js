const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // Check karo user ka role allowed hai ya nahi
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to perform this action",
      });
    }

    // Role allowed hai, next controller par jao
    next();
  };
};

module.exports = authorizeRoles;
