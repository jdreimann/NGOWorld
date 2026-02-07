import { toast } from "react-toastify";

/**
 * Checks for an active internet connection using the browser's navigator.
 * If there is no internet connection, displays an error toast message using React Toastify.
 *
 * @returns {boolean} - Returns true if there is an active internet connection, else returns false.
 */
function checkInternetConnection(actionAttempted = "unknown") {
  if (navigator.onLine === false) {
    // Event 18: internet_connection_lost
    if (window.pendo) {
      window.pendo.track("internet_connection_lost", {
        action_attempted: actionAttempted
      });
    }

    toast.error("Please check your internet connection", {
      position: "top-right",
      autoClose: 1200,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: false,
      draggable: false,
      progress: undefined,
      closeButton: false,
    });
    return false;
  }

  return true;
}

export default checkInternetConnection;
