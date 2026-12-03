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
      { index: true, element: <HomePage /> },
      { path: "dining", element: <Dining /> },
      { path: "lodging", element: <Lodging /> },
      { path: "activities", element: <Activities /> },
      { path: "transportation", element: <Transportation /> },
      { path: "FAQ", element: <FAQ /> },
      { path: "*", element: <HomePage /> },
    ],
  },
]);
