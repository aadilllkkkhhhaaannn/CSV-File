import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../features/auth/authSlice";
import Loading from "../../Components/Loading/Loading";

const Signin = () => {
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

  const { email, password } = formData;


  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData));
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
    <div className="d-flex justify-content-center align-items-center bg-light p-5">
      <div className="card shadow p-4" style={{ width: "25rem" }}>
        <h3 className="text-center mb-4">Login</h3>
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-3">
            <label htmlFor="loginEmail" className="form-label">
              Email address
            </label>
            <input
            value={email}
            type="email"
            name="email"
            onChange={handleChange}
              className="form-control"
              id="loginEmail"
              placeholder="Enter email"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label htmlFor="loginPassword" className="form-label">
              Password
            </label>
            <input
            value={password}
            onChange={handleChange}
              type="password"
              name="password"
              className="form-control"
              id="loginPassword"
              placeholder="Enter password"
              required
            />
          </div>

          {/* Remember Me */}
          <div className="mb-3 form-check">
            <input type="checkbox" className="form-check-input" id="remember" />
            <label className="form-check-label" htmlFor="remember">
              Remember me
            </label>
          </div>

          {/* Submit */}

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>

          {/* Register Link */}
          <p className="text-center mt-3">
            Don’t have an account? <Link to="/register">Register</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signin;
