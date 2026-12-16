import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({children}){

    const [user, setUser] = useState(null);
    const isAuthenticated = user !== null;

    const [loading, setLoading] = useState(true);

    function logout(){
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        
        setUser(null)
    }
    useEffect(() =>{
        try{
            const token = localStorage.getItem("token");
            const stroredUser = localStorage.getItem("user");

            if( token && stroredUser){
                setUser(JSON.parse(stroredUser));
            }
        }
        catch(error){
            logout();
        }
        finally{
            setLoading(false);
        }
    },[]);

    return(<AuthContext.Provider value={{user, setUser, isAuthenticated, loading, logout}}>
        {children}
    </AuthContext.Provider>)
}

export function useAuth(){
    return useContext(AuthContext);
}

export default AuthContext