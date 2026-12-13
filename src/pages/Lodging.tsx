import bnb from "../assets/bnb.jpg";
import hostel from "../assets/hostel.jpg";
import hotel from "../assets/hotel.jpg";
import { DetailsCard } from "../components/Lodging/DetailsCard";
import classes from "./Lodging.module.css";

export default function Lodging() {
  return (
    <div className={classes.cardFlex}>
      <DetailsCard
        image={hostel}
        imageAlt="A hostel"
        title="Hostel Information"
        description={
          "✅ Inexpensive\n\n✅ Easy access to nearby activities\n\n✅ Government Regulated & Inspected"
        }
        url="https://mahana-lodge-tahiti.mydirectstay.com/"
      />

      <DetailsCard
        image={hotel}
        imageAlt="A hotel"
        title="Hotel Information"
        description={
          "✅ Hotel Shuttle\n\n✅ Family Owned\n\n✅ Four-star resort available\n\n✅ Government Regulated & Inspected"
        }
        url="https://www.hilton.com/en/hotels/ppthihh-hilton-hotel-tahiti/"
      />

      <DetailsCard
        image={bnb}
        imageAlt="A platter of food"
        title="Bed & Breakfast Information"
        description={
          "✅ Growing number of options across the island\n\n✅ Government Regulated & Inspected"
        }
        url="https://www.tahititourisme.com/preparing-you-trip/accommodations-in-the-islands-of-tahiti/tahitian-guesthouse/"
      />
    </div>
  );
}
