import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// --- FIX: All paths changed from '../../' to '../' ---
import { UserContext } from "../context/UserContext";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

export const useUserAuth = () => {
  const { user, updateUser, clearUser } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    // 1. If user is already in state (from login), do nothing.
    if (user) return;

    // 2. If no user, see if there's a token to auto-login
    const token = localStorage.getItem("token");
    if (!token) {
      // No token, no user, definitely not logged in.
      // The <Root> component in App.jsx will handle redirecting
      // from protected routes, so we can just return here.
      return;
    }

    let isMounted = true;

    const fetchUserInfo = async () => {
      try {
        // 3. Token exists, try to get user data
        const response = await axiosInstance.get(API_PATHS.AUTH.GET_USER_INFO);

        if (isMounted && response.data) {
          updateUser(response.data); // Success! Put user in state.
        }
      } catch (error) {
        // 4. Token was invalid or expired
        console.error("Auto-login failed:", error);
        if (isMounted) {
          clearUser(); // Clear bad/old data
          navigate("/login"); // Force logout
        }
      }
    };

    fetchUserInfo();

    return () => {
      isMounted = false;
    };
  }, [user, updateUser, clearUser, navigate]); // Added 'user' to dependencies
};