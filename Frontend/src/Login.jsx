import { useState } from "react";
import { useAuth } from "./Context/AuthContext";
import { useNavigate,  Navigate, useLocation  } from "react-router-dom";

function Login(){

    const location = useLocation();

    const from = location.state?.from || "/DashBoard";

    const mockUser = {
        name: "Zed",
        email: "zed@gmail.com"
    }
    const mockPassword = "1234mz";

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { setUser, isAuthenticated, loading } = useAuth();
    const navigate = useNavigate();

    function handleEmailInput(e){
        setEmail(e.target.value)
    }
    function handlePasswordInput(e){
        setPassword(e.target.value)
    }

    const delay = (ms) =>{
        return new Promise(resolve => setTimeout(resolve,ms))
    }

    async function handleLogin(e){
        e.preventDefault();
        setError("");
        setIsSubmitting(true);
        
        const token = "mock-auth-token";

       try{
        await delay(2000);
        if( email === mockUser.email && password === mockPassword){

            localStorage.setItem("user", JSON.stringify(mockUser));
            localStorage.setItem("token", token);

            setUser(mockUser);
            navigate(from, {replace: true});
        }
        else{
            throw new Error("Invalid Email or Password");
        }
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
                <input type="email" placeholder="Enter Your email" value={email} onChange={handleEmailInput}required/>

                <label htmlFor="password">Password: </label>
                <input type="password" placeholder="Enter Your password" value={password} onChange={handlePasswordInput} required/>

                <button type="submit" disabled = {isSubmitting}> {isSubmitting ? "Logging...." : "Log In"} </button>
            </form>

            { error && <p className="login-error-message"> {error} </p>}
         </div>
        </>
    )
}

export default Login