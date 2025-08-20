import React from "react";
import "./Star.css";
export default function Star() {
  return (
    <>
      <div className="d-flex justify-content-center gap-3">
        <div id="star" className="position-relative">
          <i className="fa-solid fa-star fa-2xl"></i>
        </div>
      </div>
    </>
  );
}