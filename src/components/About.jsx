import React from "react";
import "./About.css";
import WhiteStar from "./WhiteStar";
export default function About() {
  return (
    <>
      <div className="bg-fateh pt-5 container-fluid">
        <h1 className="big text-center mb-4 text-white">About</h1>
        <WhiteStar />
        <div className="container p-5">
          <div className="row g-5 mt-5">
            <div className="col-md-3"></div>
            <div className="col-md-3">
              <h4 className="text-white">
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </h4>
            </div>
            <div className="col-md-3">
              <h4 className="text-white">
                You can create your own custom avatar for the masthead, change
                the icon in the dividers, and add your email address to the
                contact form to make it fully functional!
              </h4>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
