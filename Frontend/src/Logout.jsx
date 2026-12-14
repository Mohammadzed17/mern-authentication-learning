import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "./Context/AuthContext"


function Logout(){
    
    const {isAuthenticated, user, setUser} = useAuth();
    const navigate = useNavigate();

    function handleLogout(){

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
        navigate("/login");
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