import classes from "./FAQCard.module.css";

type Props = {
  question: string;
  answer: string;
};

export function FAQCard({ question, answer }: Props) {
  return (
    <details className={classes.card}>
      <summary>{question}</summary>
      <p>{answer}</p>
    </details>
  );
}
