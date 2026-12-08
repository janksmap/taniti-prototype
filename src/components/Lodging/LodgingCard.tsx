import classes from "./LodgingCard.module.css";

type Props = {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  url: string;
};

export function LodgingCard({ image, imageAlt, title, description, url }: Props) {
  return (
    <div className={classes.card}>
      <img src={image} alt={imageAlt} />
      <p>{title}</p>
      <p className={classes.info}>{description}</p>
      <a href={url} target="_blank" className={classes.bookButton}>
        Book Now
      </a>
    </div>
  );
}
