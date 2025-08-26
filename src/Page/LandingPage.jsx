import React from "react";
import Category from "../Components/Category";
import "./LandingPage.css";
import Products from "../Components/Products";

const LandingPage = () => {
  return (
    <div className="Landing_page">
      <Category />
      <Products />
    </div>
  );
};

export default LandingPage;
