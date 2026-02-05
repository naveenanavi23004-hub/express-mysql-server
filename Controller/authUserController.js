import { hashPassword, passwordcheck } from "../utils/hash.js";
import { createToken } from "../utils/token.js";

import AuthUserModel from "../Model/authUserModel.js"

export const authSignup = async (req, res)  => {
    try{
        const {name, email, password, role } = req.body
        const checkEmail = await AuthUserModel.userLoginModel(email)
if (checkEmail) {
    return res.status(400).json({ message: "email already exist" })
}

const newpassword = await hashPassword(password);
const id = await AuthUserModel.userSignupModel(
    {
        name: name,
        email: email,
        password: newpassword,
        role: role || "user"
    })
    res .status(201).json({
        message: "user has been created",
        useerId: id
    })
    }
catch(err) {
    res.status(500).json({message: "user has been created" })
}
}
export const authLogin = async (req, res) => {
    try {
        const { email,password } = req.body
        const user = await AuthUserModel.userLoginModel(email);
        if (!user){
            return res.status(400).json({ message: "invalid credentials" })
        }
        const userPassword = await passwordcheck(password, user.password)
        if (!userPassword) {
            return res.status(400).json({
                message: "wrong password"})
        }
        const token = createToken({ id: user.id, name: user.name, email: user.email, role: user.role})
        res.status(200).json({
            message: "login successful",
            token: token
        })
    }
    catch(err){
        res.status(500).json({ error: err.message })
    }
}