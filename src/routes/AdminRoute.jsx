import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";

/** Like PrivateRoute, but admins only: signed-out visitors go to /signin and
 *  volunteers go to /home. The API enforces the same rule; this just keeps
 *  volunteers off pages whose requests would be refused. */
function AdminRoute({ children }) {
  const { currentUser } = useContext(UserContext);
  if (!currentUser) return <Navigate to="/signin" replace />;
  if (!currentUser.isAdmin) return <Navigate to="/home" replace />;
  return children;
}

export default AdminRoute;
