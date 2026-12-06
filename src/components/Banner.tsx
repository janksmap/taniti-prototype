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
    borderRadius: "var(--border-radius)",
    width: "80%",
    textAlign: "center",
    margin: "1rem auto",
    padding: "0.5rem",
    boxShadow: "5px 5px 10px -5px rgba(0, 0, 0, 0.58)",
  },
} satisfies Record<string, CSSProperties>;
