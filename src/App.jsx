import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Portofolio from './components/Portofolio';
import About from './components/About';
import Contact from './components/Contact';
import Home from './components/Home';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Notfound from "./Notfound";
import Layout from "./Layout";
let x = createBrowserRouter([
  {path:"",element :<Layout/>,
    children:[
      {path: "About",element:<About/>},
      {path: "Portofolio",element:<Portofolio/>},
      {path: "Contact",element:<Contact/>},
      {path: "*",element:<Notfound/>},
      {index: true,element:<Home/>},
    ]
       }
])

function App() {
  return (
    <>
        <RouterProvider router={x}></RouterProvider>
    </>
  );
}

export default App;
