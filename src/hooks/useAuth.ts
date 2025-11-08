import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { loginSuccess, logout } from "../store/authSlice";
import APIService from "../api/APIService";

export const useAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state: RootState) => state.auth);
  const api = new APIService();

  const login = async (username: string, password: string) => {
    try {
      const response: any = await api.login(username, password);
      dispatch(loginSuccess(response.data));
      return { success: true };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  };

  const logoutUser = () => {
    dispatch(logout());
  };

  return {
    ...auth,
    login,
    logoutUser,
  };
};
