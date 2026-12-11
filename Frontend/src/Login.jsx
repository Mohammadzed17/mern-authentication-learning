import { useState } from "react";
import { useAuth } from "./Context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login(){

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const {setUser} = useAuth();
    const navigate = useNavigate();

    function handleNameInput(e){
        setName(e.target.value)
    }
    function handleEmailInput(e){
        setEmail(e.target.value)
    }


    function handleLogin(e){
        e.preventDefault();
        setUser({name, email});
        
        navigate("/DashBoard");
    }
    return(
        <>
         <div className="login-from">
            <form onSubmit={handleLogin}>
    
                <label htmlFor="name">Name: </label>
                <input type="text" placeholder="Enter Your Name" value={name} onChange={handleNameInput}required/>

                <label htmlFor="email">Email: </label>
                <input type="email" placeholder="Enter Your Email" value={email} onChange={handleEmailInput} required/>

                <button type="submit"> Login </button>
            </form>
         </div>
        </>
    )
}

export default Login