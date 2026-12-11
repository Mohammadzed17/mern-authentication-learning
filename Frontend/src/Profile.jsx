import { useAuth } from "./Context/AuthContext";
import { Navigate } from "react-router-dom";

function Profile() {
  const { isAuthenticated, user } = useAuth();
  
if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <p>This is Profile</p>
      <p>Your Email is {user?.email}</p>
    </>
  );
}

export default Profile;
