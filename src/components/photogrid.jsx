import React from "react";
import "./photogrid.css";

import { Link } from "react-router-dom";

export default function Photogrid(){
    
    const photos =[
            {src : "/photos/maternity.jpg",title : "maternity"},
            {src : "/photos/birthday.jpg",title : "birthday"},
            {src : "/photos/travel.jpg",title : "travel"},
            {src : "/photos/Wedding.jpg", title: "wedding"},
            {src : "/photos/maternity.jpg",title : "maternity"},
            {src : "/photos/birthday.jpg",title : "birthday"},
            {src : "/photos/travel.jpg",title : "travel"},
            {src : "/photos/Wedding.jpg", title: "wedding"},
            {src : "/photos/maternity.jpg",title : "maternity"},
            {src : "/photos/birthday.jpg",title : "birthday"},
            {src : "/photos/travel.jpg",title : "travel"},
            {src : "/photos/Wedding.jpg", title: "wedding"},
            {src : "/photos/maternity.jpg",title : "maternity"},
            {src : "/photos/birthday.jpg",title : "birthday"},
            {src : "/photos/travel.jpg",title : "travel"},
            {src : "/photos/Wedding.jpg", title: "wedding"},
    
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