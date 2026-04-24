import React from "react";
import "./home.css";
import Photogrid from "./photogrid.jsx";
import {Link} from "react-router-dom";


export default function home(){
    return(
        <div className="home-container">
            <div className="hero-section">
                    <p>Turn your moments into memory </p>
            </div>
             <Photogrid />
        </div>
    )
}