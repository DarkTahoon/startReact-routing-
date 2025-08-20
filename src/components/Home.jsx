import React from "react";
import "./Home.css";
import logo from "../assets/images/icons1.svg"
export default function Home() {
  return (
    <>
      <div className="vh-100 d-flex flex-column align-items-center justify-content-center bg-fateh">
        <img className="p-5 fix" src={logo} alt="logo" />
        <h1 className="mb-4 vbig">Start React</h1>
      </div>
    </>
  );
}
