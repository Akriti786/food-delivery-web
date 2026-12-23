import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";

import Navbar from "./components/Navbar.jsx";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Menu from "./pages/Menu.jsx";
import Orders from "./pages/Orders.jsx";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  },

  {
    path: "/",
    element: <Navbar />,
    children: [

      {
        index: true,
        element: <Dashboard />
      },

      {
        path: "menu",
        element: <Menu />
      },

      {
        path: "orders",
        element: <Orders />
      }

    ]
  }
]);

const App = () => {

  return (
    <RouterProvider
      router={router}
    />
  );
};

export default App;