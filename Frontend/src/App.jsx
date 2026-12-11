import { useContext } from "react";
import AuthContext, { useAuth } from "./Context/AuthContext";
import Login from "./Login";
import Logout from "./Logout";
import { Navigate, NavLink, Route,Routes } from "react-router-dom";
import DashBoard from "./DashBoard";
import Profile from "./Profile";

function App(){

  const {isAuthenticated} = useAuth();
  

  return(
    <>
      <header>
        <h1> Learning Context Api </h1>
        <nav>
          {!isAuthenticated && ( <Navigate to="/login"/>)}

          <NavLink to = "/login"> Log In </NavLink>
          <NavLink to = "/DashBoard"> DashBoard </NavLink>
          <NavLink to = "/Profile"> Profie </NavLink>
          <NavLink to = "/logout"> Log Out</NavLink>
        </nav>
      </header>

      
      <Routes>
        <Route path  = "/login" element ={<Login/>}/> 
        <Route path  = "/DashBoard" element ={<DashBoard/>}/> 
        <Route path  = "/Profile" element ={<Profile/>}/> 
        <Route path = "/logout" element ={<Logout/>}/>
      </Routes>
    </>
  )
  
}

export default App