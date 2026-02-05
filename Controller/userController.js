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
export const getUsersController = async (req, res) => {
  try {
    const data = await userModel.getAllUsersModel();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const updateUserPasswordController = async (req, res) => {
  try {
    const { password } = req.body;
    const updatepassword = await userModel.updateUserPasswordModel(
      req.params.id,
      { password },
    );
    if (!updatepassword) {
      res.json({ message: "User not found" });
    } else {
      res.json({ message: "Password updated successfully" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const deleteUserController = async (req, res) => {
  try {
    const deleteuser = await userModel.deleteUserModel(req.params.id);
    if (!deleteuser) {
      res.json({ message: "User not found" });
    } else {
      res.status(200).json({ message: "User deleted successfully" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
