import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import jwtDecode from "jwt-decode";

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token || jwtDecode(token).exp * 1000 < Date.now()) {
      navigate("/login");
    }
  }, [navigate]);

  return <h2></h2>;
};

export default Dashboard;