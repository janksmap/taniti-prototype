import type { CSSProperties } from "react";
import { useMatches } from "react-router";

type RouteHandle = { title: string };

export function Banner() {
  const routeMatches = useMatches();
  const currentRoute = routeMatches[routeMatches.length - 1];
  const handle = (currentRoute?.handle as RouteHandle | undefined)?.title;

  return (
    <>
      <p style={styles.banner}>{handle}</p>
    </>
  );
}

const styles = {
  banner: {
    fontSize: "2rem",
    fontWeight: "bold",
    fontFamily: "Montserrat, sans-serif",
    border: "1px solid black",
    borderRadius: "15px",
    width: "80%",
    textAlign: "center",
    margin: "1rem auto",
    padding: "0.5rem",
  },
} satisfies Record<string, CSSProperties>;
