import { useAuth } from "./Context/AuthContext";
import { Navigate } from "react-router-dom";

function Profile() {
  const { isAuthenticated, user,loading } = useAuth();

  return (
    <>
      <p>This is Profile</p>
      <p>Your Email is {user?.email}</p>
    </>
  );
}

export default Profile;
