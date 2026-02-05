import {createUserController,getUsersController,updateUserPasswordController,deleteUserController,} from "../Controller/userController.js";
import express from "express";
const userRoute = express.Router();
userRoute.post("/signup", createUserController);
userRoute.get("/getusers", getUsersController);
userRoute.put("/updatepass/:id", updateUserPasswordController);
userRoute.delete("/deleteuser/:id", deleteUserController);
export default userRoute;
