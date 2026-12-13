import classes from "./ActivitiesCard.module.css";

type Props = {
  text: string;
  image: string;
  altText: string;
};

export function ActivitiesCard({ text, image, altText }: Props) {
  return (
    <div className={classes.card}>
      <img src={image} alt={altText} />
      <p className={classes.title}>{text}</p>
    </div>
  );
}
