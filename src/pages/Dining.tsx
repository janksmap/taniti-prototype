import { Card } from "../components/Dining/Card";
import classes from "./Dining.module.css";

export default function Dining() {
  return (
    <div className={classes.container}>
      <p>
        * Numbers in parenthesis such as "(2)" indicate how many restaurants serve that type of
        cuisine.
      </p>

      <h2>Restaurants</h2>
      <div>
        <Card text="Local Fish and Rice (5)" />
        <Card text="American (3)" />
        <Card text="Pan-Asian (2)" />
      </div>

      <h2>Groceries</h2>
      <div>
        <Card text="Supermarkets (2)" />
        <Card text="Grocery Stores (2)" />
        <Card text="Convenience Store - Open 24/7 (1)" />
      </div>
    </div>
  );
}
