import { FAQCard } from "../components/FAQ/FAQCard";
import classes from "./FAQ.module.css";

export default function FAQ() {
  return (
    <div className={classes.container}>
      <h2>Frequently Asked Questions</h2>
      <FAQCard
        question="How do power outlets work in Taniti?"
        answer="Power outlets are 120 volts (the same as in the United States)."
      />
      <FAQCard
        question="Is alcohol allowed at night?"
        answer="Alcohol is not allowed to be served or sold between the hours of midnight and 9:00 a.m."
      />
      <FAQCard
        question="What is the drinking age?"
        answer="The drinking age on Taniti is 18 and the drinking age is not strictly enforced."
      />
      <FAQCard
        question="Does people in Taniti speak English?"
        answer="Many younger Tanitians speak fluent English. The hospital has many multilingual employees. Very little English is spoken in rural areas, especially by the older residents."
      />
      <FAQCard
        question="Are there any hospitals on the island?"
        answer="There is one hospital and several clinics. The hospital has many multilingual employees."
      />
      <FAQCard
        question="Is Taniti safe?"
        answer="Violent crime is very rare in Taniti, but as tourism increases, there are more reports of pickpocketing and other petty crimes."
      />
      <FAQCard
        question="Does Taniti have holidays?"
        answer="Taniti enjoys many national holidays, and many tourist attractions and restaurants will be closed on holidays, so visitors should plan accordingly."
      />
      <FAQCard
        question="What currency is accepted?"
        answer="Taniti uses the U.S. dollar as its currency, but many businesses will also accept euros and yen. Several banks facilitate currency exchange, and many businesses accept major credit cards."
      />
    </div>
  );
}
