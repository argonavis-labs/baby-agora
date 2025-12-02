import InfoHero from "./InfoHero";
import InfoContent from "./InfoContent";

export default function InfoPage() {
  return (
    <div className="flex flex-col">
      <InfoHero />
      <InfoContent />
    </div>
  );
}
