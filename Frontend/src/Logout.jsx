import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "./Context/AuthContext"


function Logout(){
    
    const {isAuthenticated, user, setUser, logout} = useAuth();
    const navigate = useNavigate();

    function handleLogout(){
        logout();
        navigate("/login", { replace: true });
    }
    return(
        <>
        <div className="logout-section">
         <h1> Your Current Data will be Lost </h1>

         <button onClick={handleLogout} className="logout-btn"> Log Out </button>
         </div>
        </>
    )
}

export default Logout