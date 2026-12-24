
import React, { useEffect, useState } from "react";
import axios from "axios";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3002/me",
          {
            withCredentials: true,
          }
        );

        if (response.data.user) {
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.log("Authentication failed:", error);

        window.location.replace("http://localhost:3000/login");
      } finally {
        setIsLoading(false);
      }
    };

    verifyUser();
  }, []);

  if (isLoading) {
    return <h3 style={{ textAlign: "center", marginTop: "100px" }}>
      Verifying your account...
    </h3>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;
