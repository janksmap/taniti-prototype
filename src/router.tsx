import { createHashRouter } from "react-router";
import RootLayout from "./layouts/RootLayout";
import Activities from "./pages/Activities";
import Dining from "./pages/Dining";
import FAQ from "./pages/FAQ";
import HomePage from "./pages/HomePage";
import Lodging from "./pages/Lodging";
import Transportation from "./pages/Transportation";

export const router = createHashRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage />, handle: { title: "Welcome to the Island of Taniti" } },
      { path: "dining", element: <Dining />, handle: { title: "Food/Dining" } },
      { path: "lodging", element: <Lodging />, handle: { title: "Lodging" } },
      { path: "activities", element: <Activities />, handle: { title: "Activities" } },
      { path: "transportation", element: <Transportation />, handle: { title: "Transportation" } },
      { path: "FAQ", element: <FAQ />, handle: { title: "FAQ" } },
      { path: "*", element: <HomePage />, handle: { title: "Welcome to the Island of Taniti" } },
    ],
  },
]);
