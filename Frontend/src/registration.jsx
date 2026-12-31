import { useState } from "react";
import {replace, useNavigate } from "react-router-dom";
import { useAuth } from "./Context/AuthContext";

function Registration(){

    const [name, setName] = useState();
    const [email, setEmail] = useState();

    const [password, setPassword] = useState();
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const {apiUrl} = useAuth();

    function handleNameChange(e){
        setName(e.target.value);
    }
    function handleEmailChange(e){
        setEmail(e.target.value);
    }
    function handlePasswordChange(e){
        setPassword(e.target.value);
    }

    async function handlecraeteAccount(e){
        e.preventDefault();
        setError("");
        setSuccess("");

        if(password.length < 8){
            return setError("Password must be atleast 8 charcters");
        }
        
        setLoading(true);
        
        try{
            const response = await fetch(`${apiUrl}/api/auth/register`,{
                method: "POST",
                headers:{
                    "Content-Type" : "application/json"
                },
                body:JSON.stringify({
                    name,
                    email,
                    password
                })
            });

            if(response.status === 409){
                throw new Error("Email Already Exist");
            }
            if(!response.ok){
                throw new Error("Please Enter valid Credentials");
            }
            const data = await response.json();
            setSuccess("Account Created Successfully");

            navigate("/login", replace)
        }
        catch(error){
            setError(error.message);
        }
        finally{
            setLoading(false);
        }

    }

    return(
        <>
         <form className="registration-form" onSubmit={handlecraeteAccount}>

            <label htmlFor="name"> Name: </label>
            <input type="text" id="name" placeholder="Enter Your name here"
             value={name} onChange={handleNameChange} required/>

            <label htmlFor="eamil"> Email: </label>
            <input type="email" id="eamil" placeholder="Enter Your Email here"
            value={email} onChange={handleEmailChange} required/>

            <label htmlFor="password"> Password: </label>
            <input type="password" id="password" placeholder="Enter Your Password here"
            value={password} onChange={handlePasswordChange} required/>

            <button type="sumbit" disabled = {loading}> Create Account </button>
         </form>
         {error && <p> {error} </p>}
         {success && <p> {success} </p>}
        </>
    )

}


export default Registration