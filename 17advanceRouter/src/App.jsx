import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";

import RootLayout from "./layouts/RootLayout";
import ErrorPage from "./pages/ErrorPage";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Tutorial from "./pages/Tutorial";
import Docs from "./pages/Docs";
import Api from "./pages/Api";
import About from "./pages/About";
import Review from "./pages/Review";
import Rating from "./pages/Rating";
import Contact from "./pages/Contact";
import Phone from "./pages/Phone";
import Email from "./pages/Email";
import Dashboard, { dashboardLoader } from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Members from "./pages/Members";
import Settings from "./pages/Settings";           // NOTUN
import Profile from "./pages/Profile";             // NOTUN
import Security from "./pages/Security";           // NOTUN
import Notifications from "./pages/Notifications"; // NOTUN
import Billing from "./pages/Billing";             // NOTUN

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    id: "root",
    handle: { title: "My App" },
    children: [
      { index: true, element: <Navigate to="/home" replace /> },

      // ---------- HOME ----------
      {
        path: "home",
        element: <Home />,
        children: [
          { index: true, element: <p>Home er default content. Product ba Tutorial select koro.</p> },
          { path: "product/:productId?", element: <Product /> },
          {
            path: "tutorial",
            element: <Tutorial />,
            children: [
              { index: true, element: <p>Tutorial er shuru. Docs e jao.</p> },
              {
                path: "docs",
                element: <Docs />,
                children: [
                  { index: true, element: <p>Docs er intro. API dekho.</p> },
                  { path: "api", element: <Api /> },
                ],
              },
            ],
          },
        ],
      },

      // ---------- ABOUT ----------
      {
        path: "about",
        element: <About />,
        children: [
          { index: true, element: <p>About er overview.</p> },
          { path: "review", element: <Review /> },
          { path: "rating", element: <Rating /> },
        ],
      },

      // ---------- CONTACT ----------
      {
        path: "contact",
        element: <Contact />,
        children: [
          { index: true, element: <p>Contact option select koro.</p> },
          { path: "phone", element: <Phone /> },
          { path: "email", element: <Email /> },
        ],
      },

      // ---------- DASHBOARD ----------
      {
        path: "dashboard",
        element: <Dashboard />,
        loader: dashboardLoader,
        caseSensitive: true,
        children: [
          { index: true, element: <p>Dashboard overview.</p> },
          { path: "admin", element: <Admin /> },
          { path: "members", element: <Members /> },

          // NOTUN: dashboard -> settings -> profile -> security
          {
            path: "settings",
            element: <Settings />,
            children: [
              { index: true, element: <p>Settings overview. Profile ba Billing tab e click koro.</p> },
              {
                path: "profile",
                element: <Profile />,
                children: [
                  { index: true, element: <p>Profile overview. Security ba Notifications tab e click koro.</p> },
                  { path: "security", element: <Security /> },
                  { path: "notifications", element: <Notifications /> },
                ],
              },
              { path: "billing", element: <Billing /> },
            ],
          },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}