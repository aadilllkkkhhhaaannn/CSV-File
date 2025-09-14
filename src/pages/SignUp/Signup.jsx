import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../../features/auth/authSlice";
import Loading from "../../Components/Loading/Loading";

const Register = () => {
  const { user, isLoading , isError , error} = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (user) {
      navigate("/home");
    }
  }, [user, navigate]);

  const { name, email, password } = formData;


  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(register(formData));
  };

  if (isLoading) {
    return (
      <>
        <Loading />
      </>
    );
  }

  if(isError){
    return (
      <>
      <h1>{error.message}</h1>
      </>
    )
  }

  return (
    <div className="d-flex justify-content-center align-items-center p-5 bg-light">
      <div className="card shadow p-4" style={{ width: "25rem" }}>
        <h3 className="text-center mb-4">Register</h3>
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-3">
            <label htmlFor="registerName" className="form-label">
              Full Name
            </label>
            <input
              type="name"
              name="name"
              value={name}
              onChange={handleChange}
              className="form-control"
              id="registerName"
              placeholder="Enter full name"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label htmlFor="registerEmail" className="form-label">
              Email address
            </label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={handleChange}
              className="form-control"
              id="registerEmail"
              placeholder="Enter email"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label htmlFor="registerPassword" className="form-label">
              Password
            </label>
            <input
              type="password"
              value={password}
              name="password"
              onChange={handleChange}
              className="form-control"
              id="registerPassword"
              placeholder="Enter password"
              required
            />
          </div>

          {/* Submit */}
          <button type="submit" className="btn btn-success w-100">
            Register
          </button>

          {/* Login Link */}
          <p className="text-center mt-3">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
