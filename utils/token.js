import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config();
export const createToken = (paylpad) => {
    return jwt.sign(paylpad, process.env.JWT_TOKEN, {
        expiresIn: process.env.JWT_EXP
    })
}
