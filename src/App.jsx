import "./App.css";

import MainHeader from "./components/MainHeader";
import ProfessionalResume from "./components/ProfessionalResume";
import ExperienceList from "./components/ExperienceList";

import experienceData from "./utils/experience.json";

function App() {
  const general = experienceData.general;
  const experience = experienceData.experience;
  return (
    <div className="page">
      <MainHeader
        name={general.name}
        title={general.title}
        email={general.email}
        phone={general.phone}
        linkedin="https://linkedin.com/in/ruca93"
        github="https://github.com/iAlan02"
        website="https://ialan02.github.io/cv-react"
      />
      <ProfessionalResume about={general.about} />
      <main>
        <ExperienceList experience={experience} />
      </main>
    </div>
  );
}

export default App;
