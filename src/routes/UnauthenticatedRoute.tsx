// import { Navigate, Outlet } from "react-router-dom";
// import { useAuth } from "../hooks/useAuth";

// const UnauthenticatedRoute = () => {
//   const { isAuthenticated } = useAuth();

//   return !isAuthenticated ? <Outlet /> : <Navigate to="/dashboard" replace />;
// };

// export default UnauthenticatedRoute;



import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import type { JSX } from "react";

interface Props {
  children: JSX.Element;
}

export const UnauthenticatedRoute = ({ children }: Props) => {
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  if (isAuthenticated) return <Navigate to="/todo" replace />;
  return children;
};
