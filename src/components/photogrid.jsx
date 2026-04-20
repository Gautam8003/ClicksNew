import React from "react";
import "./photogrid.css";

import { Link } from "react-router-dom";

export default function Photogrid(){
    
    const photos =[
            {src : "/photos/maternity.jpg"},
            {src : "/photos/birthday.jpg"},
            {src : "/photos/travel.jpg"},
            {src: "/photos/Wedding.jpg"},
            {src: "/photos/maternity.jpg"},
            {src: "/photos/birthday.jpg"},
            {src: "/photos/travel.jpg"},
            {src: "/photos/Wedding.jpg"},
            {src: "/photos/maternity.jpg"},
            {src: "/photos/birthday.jpg"},
            {src: "/photos/travel.jpg"},
            {src: "/photos/Wedding.jpg"},   
            {src: "/photos/maternity.jpg"},
            {src: "/photos/birthday.jpg"},
            {src: "/photos/travel.jpg"},
            {src: "/photos/Wedding.jpg"},
    ];
    
    return(
        <div className="photo-grid-container">
            <div className="photo-grid">
                {photos.map((photo,index) =>(
                    <div className="photo-item" key={index}>
                        <img src={photo.src} alt={photo.title} />
                        <div className="overlay">{photo.title}</div>
                    </div>
                ))}
            </div>
        </div>

    )
}