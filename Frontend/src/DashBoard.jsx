import { Navigate } from "react-router-dom";
import { useAuth } from "./Context/AuthContext"

function DashBoard(){
    const {user, isAuthenticated} = useAuth();
    
    if(!isAuthenticated){
        return <Navigate to="/login" replace/>
    }
    return(
        <>
          <p> This is DashBoaard </p>
          <p> Hey {user?.name}</p>
        </>
    )
}


export default DashBoard