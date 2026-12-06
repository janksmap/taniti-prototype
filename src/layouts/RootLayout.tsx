import { Outlet, ScrollRestoration } from "react-router";
import { Banner } from "../components/Banner";
import { NavBar } from "../components/NavBar";

export default function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <Banner />
      <NavBar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
