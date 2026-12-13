import airport from "../assets/airport.jpg";
import bus from "../assets/bus.jpg";
import cruise from "../assets/cruise.jpg";
import { DetailsCard } from "../components/Lodging/DetailsCard";
import classes from "./Transportation.module.css";

export default function Transportation() {
  return (
    <div className={classes.cardFlex}>
      <DetailsCard
        image={airport}
        imageAlt="Airport"
        title="Air"
        description={`● Almost all visitors arrive in Taniti by air.\n
          ● Small airport that can accommodate small jets and propeller planes.\n
          ● Taniti is in the process of expanding the airport so larger jets will be able to land on the island within the next few years.`}
        url="https://us.airtahitinui.com/tahiti-international-airport-ppt"
      />
      <DetailsCard
        image={bus}
        imageAlt="Bus"
        title="Ground"
        description={`● Public buses serve Taniti City and run from 5 a.m. to 11 p.m. every day.\n
          ● Private buses serve the rest of the island.\n
          ● Taxis are available in Taniti City\n
          ● Rental cars can be rented from a local rental agency near the airport.\n
          ● Bikes and helmets are available to rent from several vendors (helmets are required by law).\n
          ● Taniti City is flat and very walkable. Many tourists stay in the area surrounding Merriton Landing: this area is easy to explore on foot.\n
          ● Hotel shuttle available.`}
        url="https://map.teretahiti.pf/en/"
      />
      <DetailsCard
        image={cruise}
        imageAlt="Boat"
        title="Boat"
        description={`● A small cruise ship docks in Yellow Leaf bay for one night per week.`}
        url="https://www.varietycruises.com/destinations/tahiti"
      />
    </div>
  );
}
