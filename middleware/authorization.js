const jwt = require("jsonwebtoken");

const authorization = (req, res, next) => {
  try {
    beartoken = req.headers.authorization;

    if (!beartoken) {
      return res.status(401).json({
        message: "Bearer token not found!",
      });
    }

    const token = beartoken.split(" ");

    if (token[0] !== "Bearer") {
      return res.status(401).json({
        message: "Bearer token not found!",
      });
    }

    if (!token[1]) {
      return res.status(401).json({
        message: "token not found",
      });
    }

    const decode = jwt.verify(token[1], process.env.SECRET_KEY);

    if (decode.role !== "admin" && decode.role !== "superadmin") {
      return res.status(403).json({
        message: "You are not admin or superadmin",
      });
    }

    next();
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const superadmin = (req, res, next) => {
  try {
    beartoken = req.headers.authorization;

    if (!beartoken) {
      return res.status(401).json({
        message: "Bearer token not found!",
      });
    }

    const token = beartoken.split(" ");

    if (token[0] !== "Bearer") {
      return res.status(401).json({
        message: "Bearer token not found!",
      });
    }

    if (!token[1]) {
      return res.status(401).json({
        message: "token not found",
      });
    }

    const decode = jwt.verify(token[1], process.env.SECRET_KEY);

    if (decode.role !== "superadmin") {
      return res.status(403).json({
        message: "You are not Superadmin",
      });
    }

    next();
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



module.exports = {
  authorization,
  superadmin,
  
};
