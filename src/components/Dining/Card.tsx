import classes from "./Card.module.css";

type Props = {
  text: string;
};

export function Card({ text }: Props) {
  return (
    <div className={classes.card}>
      <p>{text}</p>
    </div>
  );
}
