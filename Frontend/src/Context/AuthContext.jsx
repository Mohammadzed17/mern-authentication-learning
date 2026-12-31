import { createContext, useContext, useEffect, useState } from "react";
import {useNavigate } from "react-router-dom";

const AuthContext = createContext();

export function AuthProvider({children}){

    const [user, setUser] = useState(null);
    const isAuthenticated = user !== null;
    const apiUrl = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    function logout(){
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        
        setUser(null)
    }

    useEffect(() =>{
        async function setLocalStorage(){
            const token = localStorage.getItem("token");
            if(!token){
                logout();
                navigate("/login");
                setLoading(false);
                return;
            }
        try{
        const response = await fetch(`${apiUrl}/api/auth/profile`,{
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
        
        const data = await response.json();
        
        if(response.status === 401){
         localStorage.removeItem("token");
         logout();
         navigate("/login");
         return;
        }

    if(response.status === 403){
        throw new Error(data.message || "Permisssion denied")
    }
    if(!response.ok){
        throw new Error(data.message || "Somethinng went wrong");
    }
    setUser(data.user);
            
    localStorage.setItem("user", JSON.stringify(data.user));
    }
    catch(error){
            console.error(error.message)
            logout();
        }
    finally{
            setLoading(false);
        }
    }
    setLocalStorage();
    },[]);

    return(<AuthContext.Provider value={{user, setUser, isAuthenticated, loading, logout, apiUrl}}>
        {children}
    </AuthContext.Provider>)
}

export function useAuth(){
    return useContext(AuthContext);
}

export default AuthContext