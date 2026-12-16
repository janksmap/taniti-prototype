import { FAQCard } from "../components/FAQ/FAQCard";
import classes from "./FAQ.module.css";

const imageCredits = [
  {
    subject: "Island",
    photographer: "Hector Marabelle",
    url: "https://www.pexels.com/photo/34978726/",
  },
  {
    subject: "Bed and breakfast",
    photographer: "Polina Tankilevitch",
    url: "https://www.pexels.com/photo/6429531/",
  },
  {
    subject: "Hostel",
    photographer: "Praisetoby Praise",
    url: "https://www.pexels.com/photo/31533077/",
  },
  {
    subject: "Hotel",
    photographer: "Beemovie Official",
    url: "https://www.pexels.com/photo/30121134/",
  },
  {
    subject: "Architecture",
    photographer: "Sonyfeo",
    url: "https://www.pexels.com/photo/34312077/",
  },
  { subject: "Beach", photographer: "Ana Kenk", url: "https://www.pexels.com/photo/36468248/" },
  { subject: "Boat", photographer: "Ruhsen Toygun", url: "https://www.pexels.com/photo/40266690/" },
  { subject: "Fishing", photographer: "Karola G", url: "https://www.pexels.com/photo/6478086/" },
  {
    subject: "Movies",
    photographer: "I-nzi Le Dal",
    url: "https://www.pexels.com/photo/14746411/",
  },
  {
    subject: "Museum",
    photographer: "Faruk Tokluoglu",
    url: "https://www.pexels.com/photo/9439263/",
  },
  {
    subject: "Rainforest",
    photographer: "Adji Lukmanto",
    url: "https://www.pexels.com/photo/19757878/",
  },
  {
    subject: "Snorkeling",
    photographer: "Aloha Photo Studio",
    url: "https://www.pexels.com/photo/10498905/",
  },
  { subject: "Volcano", photographer: "Urielink", url: "https://www.pexels.com/photo/34179051/" },
  {
    subject: "White sandy beach",
    photographer: "Morgan Freewoman",
    url: "https://www.pexels.com/photo/29451150/",
  },
  {
    subject: "Zipline",
    photographer: "Viliam Photography",
    url: "https://www.pexels.com/photo/20200198/",
  },
  {
    subject: "Airport",
    photographer: "Giovanni Spoletini",
    url: "https://www.pexels.com/photo/39500177/",
  },
  { subject: "Bus", photographer: "Image Hunter", url: "https://www.pexels.com/photo/13012408/" },
  { subject: "Cruise", photographer: "Andromeda99", url: "https://www.pexels.com/photo/11126885/" },
];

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
        question="Do people in Taniti speak English?"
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
      <hr />

      <p>Image Credits:</p>
      <ul className={classes.imageCredits}>
        {imageCredits.map(({ subject, photographer, url }) => (
          <li key={url}>
            <a href={url} target="_blank">
              {subject}: Photo by {photographer} on Pexels
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
