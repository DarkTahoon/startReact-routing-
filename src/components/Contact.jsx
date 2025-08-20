import React from "react";
import "./Contact.css";
import Star from "./Star";
export default function Contact() {
  return (
    <>
      <div className="container-fluid vh-100 d-flex flex-column justify-content-center align-items-center">
        <h1 className="big text-center mb-4 mt-4 pt-5">Contact Me</h1>
        <Star />
        <div className="mb-5"></div>
        <div className="form-floating mb-3 w-50 mx-auto">
          <input
            type="text"
            className="form-control"
            id="floatingInput"
            placeholder="Name..."
          />
          <label for="floatingInput">Name</label>
        </div>
        <div className="form-floating mb-3 w-50 mx-auto">
          <input
            type="email"
            className="form-control"
            id="floatingInput"
            placeholder="name@example.com"
          />
          <label for="floatingInput">Email address</label>
        </div>
        <div className="form-floating mb-3 w-50 mx-auto">
          <input
            type="number"
            className="form-control"
            id="floatingInput"
            placeholder="Number"
          />
          <label for="floatingInput">Phone number</label>
        </div>
        <div className="form-floating mb-3 w-50 mx-auto">
          <input
            type="text-area"
            className="form-control"
            id="floatingInput"
            placeholder="......."
          />
          <label for="floatingInput">Message</label>
        </div>
        <button className="btn btn-primary px-5 py-3 m-4">Send</button>
      </div>
    </>
  );
}
