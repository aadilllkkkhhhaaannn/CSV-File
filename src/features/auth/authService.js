const API = "/api/user/";
import axios from "axios";

const registerUser = async (formData) => {
  const response = await axios.post(API + "register", formData);
  localStorage.setItem("user", JSON.stringify(response.data));
  return response.data;
};
const loginUser = async (formData) => {
  const response = await axios.post(API + "login", formData);
  localStorage.setItem("user", JSON.stringify(response.data));
  return response.data;
};


const authService = {
  loginUser,
  registerUser,
};

export default authService;
