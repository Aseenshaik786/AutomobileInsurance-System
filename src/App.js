import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./Components/Login/Login";
// import ResetPassword from "./Components/ResetPassword/ResetPassword";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      {/* <Route path="/resetpassword" element={<ResetPassword />} /> */}
    </Routes>
  );
}

export default App;
