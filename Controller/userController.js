import userModel from "../Model/userModel.js";

export const createUserController = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const response = await userModel.createUser({ name, email, password });
    res.status(201).json({
      message: "User has been created",
      userId: response,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
