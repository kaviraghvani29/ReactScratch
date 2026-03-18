import React from 'react'
import { useState } from "react";

const Form = () => {
    // const [name, setName] = useState("");
    // const [email, setEmail] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email:"",
        password:"",
    });

    const changeHandler = (e) => {
        setFormData({...formData, [e.target.name]:e.target.value})
    };

    const handlesubmit = (e) => {
        e.preventDefault(e);
        localStorage.setItem("form",JSON.stringify(formData));
        // console.log("name:", name);
        // console.log("email:", email);
        console.log(formData);
    }
  return (
    <form onSubmit={handlesubmit}>
    <div>
        <label>Name:</label>    
        <input 
            type="text" 
            placeholder="Enter name"
            // value={name}
            name="name"
            onChange={changeHandler}
        />
    </div>
    
    <div>
        <label>Email:</label>
        <input 
            type="text" 
            placeholder="Enter email"
            // value={email}
            name="email"
            onChange={changeHandler}
            />
    </div>

    <div>
        <label>Password:</label>
        <input 
            type="password" 
            placeholder="Enter password"
            // value={email}
            name="password"
            onChange={changeHandler}
            />
    </div>

    <button className="submit">Submit</button>
    </form>
  )
}

export default Form