import { skills } from "../data/portfolio";
import { Section } from "./Shared";
export default function Skills() {
  return (
    <Section
      gray
      id="skills"
      label="My Toolkit"
      title={
        <>
          Technologies I <em>Work With</em>
        </>
      }
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {skills.map(([name, Icon, type, color]) => (
          <div className="tool" key={name}>
            <Icon size={43} color={color} />
            <b>{name}</b>
            <small>{type}</small>
          </div>
        ))}
      </div>
    </Section>
  );
}
