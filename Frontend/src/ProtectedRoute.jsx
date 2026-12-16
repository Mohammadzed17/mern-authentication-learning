import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./Context/AuthContext"


function ProtectedRoute(){

    const {loading, isAuthenticated} = useAuth();
    const location = useLocation();

    if (loading){
    return <p className="loading-message"> Loading... </p>
    }
    if (!isAuthenticated) {
    return <Navigate to="/login"
                    state={{from: location.pathname}} 
                    replace />;
    }

    return <Outlet/>
}

export default ProtectedRoute