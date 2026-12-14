import { useAuth } from "./Context/AuthContext";
import { Navigate } from "react-router-dom";

function Profile() {
  const { isAuthenticated, user,loading } = useAuth();

  if (loading){
    return <p className="loading-message"> Loading... </p>
  }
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
