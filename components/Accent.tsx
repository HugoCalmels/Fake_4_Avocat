// Met en gras les repères utiles dans un texte : délais, montants, « gratuit ».
// Ex. « 15 jours », « 12 mois », « 60 € », « 3 ans ».
const MOTIF =
  /(\d{1,3}(?:[  ]\d{3})*(?:[,.]\d+)?\s?(?:%|€|jours?(?:\s(?:ouvrables|calendaires|ouvrés))?|mois|ans?|semaines?|heures?|h\b)|gratuite?s?|sans juge|obligatoire)/gi;

export default function Accent({ children }: { children: string }) {
  const morceaux = children.split(MOTIF);
  return (
    <>
      {morceaux.map((m, i) => (i % 2 === 1 ? <strong key={i}>{m}</strong> : m))}
    </>
  );
}
