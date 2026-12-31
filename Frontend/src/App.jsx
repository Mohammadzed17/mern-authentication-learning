import { useContext } from "react";
import AuthContext, { useAuth } from "./Context/AuthContext";
import Login from "./Login";
import Logout from "./Logout";
import { Navigate, NavLink, Route,Routes } from "react-router-dom";
import DashBoard from "./DashBoard";
import Profile from "./Profile";
import ProtectedRoute from "./ProtectedRoute";
import Registration from "./registration";

function App(){

  const {isAuthenticated, loading} = useAuth();
  
  return(
    <>
      <header>
        <h1> Learning Context Api </h1>
        <nav>
          { loading && <p className="loading-message"> Loading... </p>}

          {!isAuthenticated && <NavLink to = "/login"> Log In </NavLink>}
          <NavLink to = "/DashBoard"> DashBoard </NavLink>
          <NavLink to = "/Profile"> Profie </NavLink>
          {isAuthenticated && <NavLink to= "/logout"> Log Out </NavLink>}
          
        </nav>
      </header>

      <Routes>
        <Route path  = "/login" element ={<Login/>}/> 
        <Route path = "/registration" element ={<Registration/>}/>

        <Route element= {<ProtectedRoute/>}>
        <Route path  = "/DashBoard" element ={<DashBoard/>}/> 
        <Route path  = "/Profile" element ={<Profile/>}/> 
        </Route>
        <Route path = "/logout" element ={<Logout/>}/>

      </Routes>
    </>
  )
  
}

export default App