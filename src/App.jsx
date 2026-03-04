import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import PostDetails from "./pages/PostDetails";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthProtectedRoute from "./components/AuthProtectedRoute";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import Profile from "./pages/Profile";
import { ToastContainer } from "react-toastify";
import { Offline } from "react-detect-offline";
import { toast, Slide } from "react-toastify";

const router = createBrowserRouter([
  {
    element: (
      <>
        <Navbar />
      </>
    ),
    children: [
      {
        path: "/",
        element: (
          <AuthProtectedRoute>
            <Login />
          </AuthProtectedRoute>
        ),
      },
      {
        path: "/register",
        element: (
          <AuthProtectedRoute>
            <Register />
          </AuthProtectedRoute>
        ),
      },
      {
        path: "/home",
        element: (
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        ),
      },
      {
        path: "/PostDetails/:_id",
        element: (
          <ProtectedRoute>
            <PostDetails />
          </ProtectedRoute>
        ),
      },
      {
        path: "/profile",
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);

const queryClientConfig = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClientConfig}>
      <Offline>
        <ShowOfflineToast />
      </Offline>
      <RouterProvider router={router} />
      <ToastContainer />
    </QueryClientProvider>
  );
}

function ShowOfflineToast() {
  toast.error("You are currently offline", {
    position: "bottom-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "dark",
    transition: Slide,
  });

  return null;
}

export default App;
