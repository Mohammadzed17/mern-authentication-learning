import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({children}){

    const [user, setUser] = useState(null);
    const isAuthenticated = user !== null;

    return(<AuthContext.Provider value={{user, setUser, isAuthenticated}}>
        {children}
    </AuthContext.Provider>)
}

export function useAuth(){
    return useContext(AuthContext);
}

export default AuthContext