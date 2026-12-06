import island from "../assets/island.jpg";
import classes from "./HomePage.module.css";

export default function HomePage() {
  return (
    <div className={classes.container}>
      <img src={island} alt="Top-down view of an island" className={classes.image} />
      <div className={classes.text}>
        <p>Taniti is a small, tropical island in the Pacific.</p>
        <p>
          While the island has an area of less than 500 square miles, the terrain is varied and
          includes both sandy and rocky beaches, a small but safe harbor, lush tropical rainforests,
          and a mountainous interior that includes a small, active volcano.
        </p>
        <p>
          Taniti has an indigenous population of about 20,000. Until a recent increase in tourism,
          most of the Tanitian economy was dominated by fishing or agriculture.
        </p>
      </div>
    </div>
  );
}
