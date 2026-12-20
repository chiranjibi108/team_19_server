import jwt from "jsonwebtoken";
import ENV_CONFIG from "../config/env.config.js";
//generate jwt token
export const generateJWTToken = (payload) => {
    const token = jwt.sign(payload, ENV_CONFIG.JWT_SECRET, {
        expiresIn: ENV_CONFIG.JWT_EXPIRES_IN,
    });
    return token;
};
//*verify jwt token
export const verifyToken = (token) => {
    //    const data = jwt.verify(token,ENV_CONFIG.JWT_SECRET);
    //    return data;
    return jwt.verify(token, ENV_CONFIG.JWT_SECRET);
};
//# sourceMappingURL=jwt.util.js.map