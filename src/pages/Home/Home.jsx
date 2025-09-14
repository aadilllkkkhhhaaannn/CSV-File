import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import fetchUsers from "../../Data/API/user";
import Loading from "../../Components/Loading/Loading";
import Data from "../../../src/Components/CSV/Data";

const Home = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  // getUsers from api
  useEffect(() => {
    const getUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError("Failed to fetch Users");
        console.log("Error", err);
      } finally {
        setLoading(false);
      }
    };
    getUsers();
  }, []);
  if (loading) {
    return (
      <>
        <Loading />
      </>
    );
  }

  if (error) {
    return (
      <>
        <p>{error}</p>
      </>
    );
  }

  return (
    <>
      {Array.isArray(users) && users.length > 0 ? (
        users?.map((data) => (
          <div key={data.id || data.name}>
            <p>{data.price}</p>
            <p>{data.category}</p>
            <p>{data.name}</p>
          </div>
        ))
      ) : (
        <p>{error}</p>
      )}

      {/* get data from CSV */}
      <Data data={users} />
    </>
  );
};

export default Home;
