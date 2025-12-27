import React from "react";
import useAuth from "../hooks/useAuth";

function RequireAuth({ children }: { children: React.ReactNode }) {
  useAuth();

  return <div>{children}</div>;
}

export default RequireAuth;
