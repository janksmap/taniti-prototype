import architecture from "../assets/architecture.jpg";
import beach from "../assets/beach.jpg";
import boat from "../assets/boat.jpg";
import fishing from "../assets/fishing.jpg";
import movies from "../assets/movies.jpg";
import museum from "../assets/museum.jpg";
import rainforest from "../assets/rainforest.jpg";
import snorkeling from "../assets/snorkeling.jpg";
import volcano from "../assets/volcano.jpg";
import whiteSandyBeach from "../assets/white sandy beach.jpg";
import zipline from "../assets/zipline.jpg";
import { ActivitiesCard } from "../components/Activities/ActivitiesCard";
import classes from "./Activities.module.css";

export default function Activities() {
  return (
    <div className={classes.container}>
      <h2>Entertainment</h2>
      <div className={classes.activitiesCardContainer}>
        <ActivitiesCard text="Beaches" image={beach} altText="Beach" />
        <ActivitiesCard text="See a movie" image={movies} altText="Movies" />
        <ActivitiesCard text="Ziplining in the Rainforest" image={zipline} altText="Zipline" />
        <ActivitiesCard text="Local History Museum" image={museum} altText="Museum" />
        <ActivitiesCard text="Snorkeling" image={snorkeling} altText="Snorkeling" />
        <ActivitiesCard
          text="Chartered Fishing Tours"
          image={fishing}
          altText="Two Fish with hooks"
        />
      </div>

      <h2>Sightseeing</h2>
      <div className={classes.activitiesCardContainer}>
        <ActivitiesCard
          text="Native Architecture in Taniti City"
          image={architecture}
          altText="Hut on grassy hill"
        />
        <ActivitiesCard
          text="Yellow Leaf Bay"
          image={whiteSandyBeach}
          altText="White Sandy Beach"
        />
      </div>

      <h2>Other Popular Activities</h2>
      <div className={classes.activitiesCardContainer}>
        <ActivitiesCard text="Boat and Bus Tours of the Island" image={boat} altText="Boat" />
        <ActivitiesCard text="Hikes in the Rain Forest" image={rainforest} altText="Rain Forest" />
        <ActivitiesCard text="Visit Taniti's Active Volcano" image={volcano} altText="Volcano" />
      </div>
    </div>
  );
}
