const JWT = require('jsonwebtoken');

const secret = 'Batman@123$';

function createTokenForUsers(user){
    const payload = {
        _id: user._id,
        email: user.email,
        profileImageUrl: user.profileImageUrl,
        role: user.role
    }
    const token = JWT.sign(payload,secret);
    return token;
};


function validateToken(token) {
    try {
        console.log("Validating token:", token);
        return JWT.verify(token, secret);
    } catch (error) {
        console.error("JWT Validation Error:", error);
        return null; // Instead of throwing, return null to indicate failure
    }
}

module.exports = { createTokenForUsers, validateToken };