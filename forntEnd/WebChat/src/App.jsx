import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./comp/Navbar";
import Login from "./comp/LoginForm";
import AddUser from "./comp/AddUser";
import Home from "./comp/Home";
import PrivateRoute from "./comp/PrivateRoute";
import ChatHome from "./comp/ChatHome";
import Footer from "./comp/Footer";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add-user" element={<AddUser />} />
        <Route path="/chat" element={<PrivateRoute> <ChatHome></ChatHome> </PrivateRoute>} />
      </Routes>
      <Footer></Footer>
    </Router>
  );
}

export default App;
