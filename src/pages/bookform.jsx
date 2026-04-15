import React, { useState } from "react";
import "./bookform.css";
import {book} from "../../backend/services/auth.js";


export default function BookForm(){

    const [name,setName] = useState("");
    const [date,setDate] = useState("");
    const [phone,setPhone] = useState("");

    const handleSubmit = () => {
        if (!name || !date || !phone){
            alert("please fill all the fieds");
            return ;
        }

        book(name,date,phone)
            .then(()=>{
                alert("Booked");  

                setName("");
                setDate("");
                setPhone("");
            })
            .catch((err)=>{
                alert(err.message);
            })

    }

    return(
            <div className="book-container">
                <div className="book-form">
                    <input type="text" placeholder="Name" className="input" onChange={(e) => setName(e.target.value)} />
                    <input type="date" placeholder="date" className="input" onChange={(e) => setDate(e.target.value)}/>
                    <input type="number" placeholder="Phone Number" className="input" onChange={(e)=> setPhone(e.target.value)}/>
                    <div>
                    <button type="button" className="button" onClick={handleSubmit}>Submit</button>
                    </div>
                </div>
            </div>
    )
}