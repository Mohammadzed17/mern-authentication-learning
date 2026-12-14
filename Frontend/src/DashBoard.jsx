import { Navigate } from "react-router-dom";
import { useAuth } from "./Context/AuthContext"

function DashBoard(){
    const {user, isAuthenticated, loading} = useAuth();
    
    if (loading) {
        return <p>Loading...</p>;
    }

    if(!isAuthenticated){
        return <Navigate to="/login" replace/>
    }
    return(
        <>
          <p> This is DashBoaard </p>
          <p> Hey {user?.email.split("@")[0]}</p>
        </>
    )
}


export default DashBoard