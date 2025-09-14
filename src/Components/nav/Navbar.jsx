import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { logOut } from "../../features/auth/authSlice";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogOut = () => {
    dispatch(logOut());
  };

  return (
    <>
      <nav class="navbar navbar-light bg-light">
        <div class="container-fluid">
          <span className="navbar-brand mb-0 h1">Auth</span>
          <span className="float-end">
            {user ? (
              <Link
                className="m-2 btn btn-sm btn-danger rounded"
                onClick={handleLogOut}
              >
                LogOut
              </Link>
            ) : (
              <>
                <Link to="/login" className="m-1 btn btn-sm btn-dark rounded">
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="m-2 btn btn-sm btn-dark rounded"
                >
                  Sign up
                </Link>
              </>
            )}
          </span>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
