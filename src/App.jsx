import Navbar from "./Components/nav/Navbar";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Signin from "./pages/SignIn/Signin";
import Signup from "./pages/SignUp/Signup";
import Home from "./pages/Home/Home";

const App = () => {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Signin />} />
          <Route path="/register" element={<Signup />} />
        </Routes>
      </Router>
    </>
  );
};

export default App;
