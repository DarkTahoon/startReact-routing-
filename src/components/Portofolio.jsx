import React, { useEffect, useRef, useState } from "react";
import "./Portofolio.css";
import Star from "./Star";
import house from "../assets/images/icons2.png";
import cake from "../assets/images/icons3.png";
import tent from "../assets/images/icons4.png";
import controller from "../assets/images/icons5.png";
import safe from "../assets/images/icons6.png";
import submarine from "../assets/images/icons7.png";
export default function Portofolio() {
  const [condition, setCondition] = useState(false);
  const [pic, setPic] = useState("");
  const [index, setIndex] = useState(0);
  const divref = useRef(null);
  let names = [
    "LOG CABIN",
    "TASTY CAKE",
    "CIRCUS TENT",
    "CONTROLER",
    "LOCKED SAFE",
    "SUBMARINE",
  ];
  useEffect(() => {
    if (condition && divref.current) {
      divref.current.focus();
    }
  }, [condition]);
  function showDiv(picture, num) {
    setCondition(true);
    setPic(picture);
    setIndex(num);
  }
  function hideDiv() {
    setCondition(false);
  }

  return (
    <>
      <div className="container-fluid">
        <div className="container">
          <h1 className="big text-center pt-5">Portofolio</h1>
          <Star />
          <div className="mb-5"></div>
          <div className="row g-5 mt-5 mb-5 pb-5">
            <div className="col-lg-4 col-sm-6 mb-5 me-0 position-relative">
              <div
                onClick={() => showDiv(house, 0)}
                id="screen"
                className="rounded-4 d-flex justify-content-center align-items-center"
              >
                <i class="fa-solid fa-plus fa-7x text-white"></i>
              </div>
              <img className="w-100 rounded-4" src={house} alt="LOG CABIN" />
            </div>
            <div className="col-lg-4 col-sm-6 mb-5 position-relative">
              <div
                onClick={() => showDiv(cake, 1)}
                id="screen"
                className="rounded-4 d-flex justify-content-center align-items-center"
              >
                <i class="fa-solid fa-plus fa-7x text-white"></i>
              </div>
              <img className="w-100 rounded-4" src={cake} alt="TASTY CAKE" />
            </div>
            <div className="col-lg-4 col-sm-6 mb-5 position-relative">
              <div
                onClick={() => showDiv(tent, 2)}
                id="screen"
                className="rounded-4 d-flex justify-content-center align-items-center"
              >
                <i class="fa-solid fa-plus fa-7x text-white"></i>
              </div>
              <img className="w-100 rounded-4" src={tent} alt="CIRCUS TENT" />
            </div>
            <div className="col-lg-4 col-sm-6 mb-5 position-relative">
              <div
                onClick={() => showDiv(controller, 3)}
                id="screen"
                className="rounded-4 d-flex justify-content-center align-items-center"
              >
                <i class="fa-solid fa-plus fa-7x text-white"></i>
              </div>
              <img
                className="w-100 rounded-4"
                src={controller}
                alt="CONTROLER"
              />
            </div>
            <div className="col-lg-4 col-sm-6 mb-5 position-relative">
              <div
                onClick={() => showDiv(safe, 4)}
                id="screen"
                className="rounded-4 d-flex justify-content-center align-items-center"
              >
                <i class="fa-solid fa-plus fa-7x text-white"></i>
              </div>
              <img className="w-100 rounded-4" src={safe} alt="LOCKED SAFE" />
            </div>
            <div className="col-lg-4 col-sm-6 mb-5 position-relative">
              <div
                onClick={() => showDiv(submarine, 5)}
                id="screen"
                className="rounded-4 d-flex justify-content-center align-items-center"
              >
                <i class="fa-solid fa-plus fa-7x text-white"></i>
              </div>
              <img
                className="w-100 rounded-4"
                src={submarine}
                alt="SUBMARINE"
              />
            </div>
          </div>
        </div>
        {condition && (
          <div className="darkScreen position-fixed z-3 top-0 bottom-0 p-5 d-flex justify-content-center align-items-center">
            <div
              tabIndex={-1}
              ref={divref}
              onBlur={() => hideDiv()}
              className="bg-white p-5 d-flex flex-column rounded-4"
            >
              <h1 className="bigger text-center">{names[index]}</h1>
              <Star />
              <button onClick={() => hideDiv()} className="btn btn-dark m-5">
                <i className="fa-solid fa-xmark fa-2xl"></i>
              </button>
              <div className="d-flex gap-5 justify-content-between align-items-center flex-md-row flex-column">
                <img className="fix rounded-4" src={pic} alt="picture" />
                <p className="text-center">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Voluptatum deserunt ad ratione est sapiente veritatis porro!
                  Optio velit culpa a ex vitae officia quod delectus veritatis,
                  nostrum perspiciatis veniam ab?
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
