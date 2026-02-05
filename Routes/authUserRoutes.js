import express from 'express'

import { protect } from '../Middleware/protect.js'
import { isAdmin } from '../Middleware/admin.js'
import { userSignup, login} from '../Controller/authUserController.js'
import { use } from 'react'

 const authUserRoute = express.Router()
// http://localhost:5000/api/authu/authsignup
 authUserRoute.post('/authsignup', userSignup)
 authUserRoute.post('/authlogin', login)

 authUserRoute.get("/profile", protect, (req, res) => {
    res.json({ message: "protected profile",
        user: req.role
    })
 })
 authUserRoute.get("/admin", protect, isAdmin, (req, res) => {
    res.json({ 
        message: "welcome admin user",
        user: req.role
    })
 })

    export default authUserRoute
 