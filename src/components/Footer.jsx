import React from "react";
import "./Footer.css";
export default function Footer() {
  return (
    <>
      <div className="bg-kohly p-5">
        <div className="row mt-5">
          <div className="col-md-4">
            <h1 className="bigger text-white text-center">Location</h1>
            <p className="text-white text-center">
              2215 John Daniel Drive Clark, MO 65243
            </p>
          </div>
          <div className="col-md-4 mt-sm-5 mt-md-0">
            <h1 className="bigger text-white text-center mb-3">
              Around the web
            </h1>
            <div className="d-flex gap-3 justify-content-center">
              <div
                id="face"
                className="rounded-circle d-flex justify-content-center align-items-center"
              >
                <i id="ico" className="fa-brands fa-facebook-f fa-2xl text-white"></i>
              </div>
              <div
                id="face"
                className="rounded-circle d-flex justify-content-center align-items-center"
              >
                <i id="ico" className="fa-brands fa-twitter fa-2xl text-white"></i>
              </div>
              <div
                id="face"
                className="rounded-circle d-flex justify-content-center align-items-center"
              >
                <i id="ico" className="fa-brands fa-linkedin fa-2xl text-white"></i>
              </div>
              <div
                id="face"
                className="rounded-circle d-flex justify-content-center align-items-center mb-5"
              >
                <i id="ico" className="fa-brands fa-youtube fa-2xl text-white"></i>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <h1 className="bigger text-white text-center">About freelancer</h1>
            <p className="text-center text-white">
              Freelance is a free to use, MIT licensed Bootstrap theme created
              by Hamza Nouh
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
