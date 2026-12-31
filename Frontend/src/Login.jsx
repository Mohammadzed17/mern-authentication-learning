import { useState } from "react";
import { useAuth } from "./Context/AuthContext";
import { useNavigate,  Navigate, useLocation, NavLink  } from "react-router-dom";

function Login(){

    const location = useLocation();

    const from = location.state?.from || "/DashBoard";

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { setUser, isAuthenticated, loading, apiUrl} = useAuth();
    const navigate = useNavigate();

    function handleEmailInput(e){
        setEmail(e.target.value)
    }
    function handlePasswordInput(e){
        setPassword(e.target.value)
    }

    async function handleLogin(e){
        e.preventDefault();
        setError("");
        setIsSubmitting(true);

       try{
        const response = await fetch(`${apiUrl}/api/auth/login`,{
            method: "POST",
            headers: {
                "Content-Type" : "application/json"
            },
            body:JSON.stringify({
                email, password
            })
        });

        const data = await response.json();

        if(!response.ok){
            throw new Error( data.message || "login Failed");
        }

        localStorage.setItem("token", data.token);
        setUser(data.user);
       }
       catch(error){
        setError(error.message);
       }
       finally{
        setIsSubmitting(false);
       }
    }
    if(loading) {
    return <p>Loading...</p>;
    }
    
    if(isAuthenticated) {
    return <Navigate to={from} replace />;
    }

    return(
        <>
         <div className="login-from">
            <form onSubmit={handleLogin}>
    
                <label htmlFor="email">Email: </label>
                <input type="email" id = "email" placeholder="Enter Your email" value={email} onChange={handleEmailInput}required/>

                <label htmlFor="password">Password: </label>
                <input type="password" id = "password" placeholder="Enter Your password" value={password} onChange={handlePasswordInput} required/>

                <button type="submit" disabled = {isSubmitting}> {isSubmitting ? "Logging...." : "Log In"} </button>
                <NavLink to = "/registration" replace> Create An Account </NavLink>
            </form>

            { error && <p className="login-error-message"> {error} </p>}
         </div>
        </>
    )
}

export default Login