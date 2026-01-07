import React, { useState } from "react";
import { FaListCheck } from "react-icons/fa6";
import { FaWpforms } from "react-icons/fa";
import './register.css'


const Register = () => {
    let  [name , setname]= useState("")
    let [number,setnumber]= useState("")
    let [email,setemail]=useState("")
    let [address,setaddress]=useState("")
    let [first,setfirst]=useState("")
    let [last,setlast]=useState("")
    let [region,setregion]=useState("")
    let [city,setcity]=useState("")


    function handlename(e){
        setname(e.target.value)
    }
    function handlenumber(e){
        setnumber(e.target.value)
    }
    function handleEmail(e){
    setemail(e.target.value)
    }
    function handleaddress(e){
        setaddres(e.target.value)
    }
    function handlefirst(e){
        setfirst(e.target.value)
    }
    function handlelast(e){
        setlast(e.target.value)
    }
    function handleregion(e){
        setregion(e.target.value)
    }
    function handlecity(e){
        setcity(e.target.value)
    }

    function handleSubmit(e){
    e.preventDefault()
    console.log(name);
    console.log(number);
    console.log(email);
    console.log(address);
    console.log(first);
    console.log(last);
    console.log(region);
    console.log(city);
    
    
    
    setname("")
    setnumber("")
    setemail("")
    setaddress("")
    setfirst("")
    setregion("")
    setcity("")
    }
    return(
        <>
        <div className="Register">
              
            <form onSubmit={handleSubmit}>
                <div className="section2"><h1>Submit Question</h1>
                <p>please fill out this form to submit your image request</p></div>
                <div className="section3"><FaListCheck fontSize={30} /></div>
                <div className="section1">
                <div><input type="first" value={first} placeholder="enter your firstname" onChange={handlefirst}/></div>
                <div><input type="last" value={last} placeholder="enter your lastname" onChange={handlelast}/></div>
                </div>
                <input type="name" value={name} placeholder="enter your username" onChange={handlename}/>
                <input type="number" value={number} placeholder=" phone" onChange={handlenumber}/>
                <input type="email"  value={email} placeholder=" email" onChange={handleEmail}/>
                <input type="text" value={address} placeholder=" address" onChange={handleaddress}/>
                 <div className="section4">
                  <div><input type="region" value={region} placeholder=" region" onChange={handleregion}/></div>
                  <div><input type="city" value={city} placeholder=" city" onChange={handlecity}/></div>
                 </div>
                <button type="submit">submit</button>
                 <div className="section5">
                    <div><p>other applications and others</p></div>
                    <div><a href="">+998-99-090-33-12</a></div>
                 </div>
            </form>
        </div>
        </>
    )
}
export default Register