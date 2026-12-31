import { useEffect, useState } from "react"
import { useAuth } from "./Context/AuthContext";
import { useNavigate } from "react-router-dom";

function Profile(){

  const [name,setName] = useState("");
  const {apiUrl, logout} = useAuth();
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() =>{
     if(!token){
      logout();
      navigate("/login");
      return;
  }
    async function getData(){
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

      setName(data.user.name);
    }
    catch(error){
      console.error(error.message);
    }
  }

  getData();
  },[]);

  return(
    <>
    <p> This is Profile </p>
    <p> name: {name} </p>
    </>
  )
}

export default Profile