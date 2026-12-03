import { Outlet, ScrollRestoration } from "react-router";
import { NavBar } from "../components/NavBar";

export default function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <NavBar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
