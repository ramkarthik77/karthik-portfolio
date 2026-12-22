import { Leadership, Practice } from "../components/Practice";
import { About, Career, Contact, Education, FutureVision, Innovation } from "../components/PortfolioSections";
import ProjectShowcase from "../components/ProjectShowcase";
import { profile } from "../data/profile";
import { destinations } from "./config";

export default function DestinationContent({ index }: { index: number }) {
  const d = destinations[index];
  return (
    <div className="destination-profile">
      <p className="park-eyebrow">{d.number} / {d.label}</p>
      <h2>{d.name}</h2>
      {index === 0 && <><p className="panel-lead">{profile.role}</p><p>{profile.tagline}</p><About /></>}
      {index === 1 && <Career chronological />}
      {index === 2 && <><Innovation /><h2 className="destination-subheading">Enterprise case studies</h2><ProjectShowcase projects={profile.work} /></>}
      {index === 3 && <><Practice /><h2 className="destination-subheading">Engineering leadership</h2><Leadership /><h2 className="destination-subheading">Future vision</h2><FutureVision /><h2 className="destination-subheading">Education</h2><Education /></>}
      {index === 4 && <><Contact /></>}
    </div>
  );
}
