import api from "./api";

const fetchUsers = async () => {
  try {
    const res = await api.get("/data");
    return res.data;
  } catch (error) {
    console.log("Fetch Error", error);
    return []
  }
};

export default fetchUsers;
