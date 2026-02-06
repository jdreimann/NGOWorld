import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, useEffect } from "react";
import { useSelector } from "react-redux";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { BacktoTop } from "./components/shared";
import { selectIsLoggedIn, selectUser } from "./redux/slice/userSlice";
import "./styles/App.css";
import "./styles/Globals.scss";
import routesConfig from "./utils/routesConfig.jsx";

const App = () => {
  const queryClient = new QueryClient();
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const user = useSelector(selectUser);

  // Initialize Pendo on app load
  useEffect(() => {
    if (window.pendo) {
      // If user is logged in (from persisted session), identify them
      if (isLoggedIn && user && (user._id || user.id)) {
        window.pendo.identify({
          visitor: {
            id: user._id || user.id,
            email: user.email,
            full_name: user.name || user.fullName,
            user_type: user.userType,
            profile_completed: user.isProfileCompleted
          }
        });
      } else {
        // Otherwise initialize with anonymous ID
        window.pendo.initialize({
          visitor: {
            id: 'ANONYMOUS_VISITOR_ID'
          }
        });
      }
    }
  }, [isLoggedIn, user]);

  return (
    <QueryClientProvider client={queryClient}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <div className="app">
          <ToastContainer />
          <Suspense fallback={"Loading . . ."}>
            <Router>
              <Routes>
                {routesConfig.map((route, index) => (
                  <Route
                    key={index}
                    exact
                    path={route?.path}
                    element={route?.element}
                  />
                ))}
              </Routes>
            </Router>
          </Suspense>
          <BacktoTop />
        </div>
      </LocalizationProvider>
    </QueryClientProvider>
  );
};

export default App;
