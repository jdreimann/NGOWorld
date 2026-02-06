import { emailRegex } from "@/static/Constants";
import { updateUserData } from "@redux/slice/userSlice";
import checkInternetConnection from "@utils/CheckInternetConnection";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { LoginUser, RegisterUser } from "../service/MilanApi";
import { showErrorToast, showSuccessToast } from "../utils/Toasts";

export function useAuth(authType) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  async function authenticateUser(credentials, setErrors) {
    if (!checkInternetConnection()) {
      return;
    }

    if (emailRegex.test(credentials.email) === false) {
      setErrors((prev) => ({
        ...prev,
        email: "Please enter a valid email address",
      }));

      // Track validation error
      if (typeof window !== "undefined" && window.pendo) {
        window.pendo.track("validation_error_displayed", {
          error_field: "email",
          error_message: "Please enter a valid email address",
          form_type: authType === "signup" ? "signup" : "signin",
        });
      }

      return;
    }

    // Passwords needs to be minimum 8 characters long with atleast 1 number, 1 uppercase and 1 lowercase letter
    const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
    if (passwordRegex.test(credentials.password) === false) {
      setErrors((prev) => ({
        ...prev,
        password:
          "Password must be minimum 8 characters long with atleast 1 number, 1 uppercase and 1 lowercase letter",
      }));
      return;
    }

    setLoading(true);

    const response = await (authType === "signin"
      ? LoginUser(credentials)
      : RegisterUser({
          ...credentials,
          userType: credentials.userType.value,
        }));

    if (response?.status === 201 || response?.status === 200) {
      showSuccessToast(response?.data?.message);
      dispatch(
        updateUserData({
          ...response.data.user,
          isLoggedIn: true,
        }),
      );

      // Track sign-up or sign-in event
      if (authType === "signup") {
        if (typeof window !== "undefined" && window.pendo) {
          window.pendo.track("user_signed_up", {
            user_type: response.data.user?.userType || "unknown",
            account_type: response.data.user?.userType || "unknown",
            email: response.data.user?.email || "",
            signup_method: "email_password",
          });
        }
      } else {
        if (typeof window !== "undefined" && window.pendo) {
          window.pendo.track("user_signed_in", {
            user_type: response.data.user?.userType || "unknown",
            email: response.data.user?.email || "",
            signin_method: "email_password",
          });
        }
      }

      setTimeout(() => {
        navigate("/");
        setLoading(false);
      }, 1000);
    } else {
      showErrorToast(response?.data?.message);

      // Track authentication error
      if (typeof window !== "undefined" && window.pendo) {
        window.pendo.track("authentication_error", {
          error_type: response?.status >= 400 && response?.status < 500 ? "client_error" : "server_error",
          error_message: response?.data?.message || "Authentication failed",
          auth_method: "email_password",
          page: authType === "signup" ? "signup" : "signin",
        });
      }

      setLoading(false);
    }
  }

  return {
    authenticateUser,
    loading,
  };
}
