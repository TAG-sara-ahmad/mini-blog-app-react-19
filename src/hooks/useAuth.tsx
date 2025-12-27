import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { AuthAPI } from "../api";
import { setCurrentUserAccount } from "../redux/slices/userSlice";

function useAuth() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  useEffect(() => {
    const user = AuthAPI.currentUserProfile();

    if (!user?.id) {
      navigate("/auth_layout");
    } else {
      dispatch(setCurrentUserAccount(user));
    }
  }, []);
  return <></>;
}

export default useAuth;
