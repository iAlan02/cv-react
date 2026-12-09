import ExperienceItem from "./ExperienceItem";
import ExperienceDetails from "./ExperienceDetails";
import Modal from "./Modal";
import classes from "./ExperienceList.module.css";
import { GiSwordsEmblem } from "react-icons/gi";
import { useState } from "react";

const ExperienceList = ({ experience }) => {
  const [selectedJob, setSelectedJob] = useState(null);

  return (
    <section className={classes.section} aria-labelledby="experience-heading">
      <div className={classes.heading}>
        <div>
          <p className={classes.eyebrow}>Career timeline</p>
          <h2 id="experience-heading">Experience</h2>
        </div>
        <GiSwordsEmblem aria-hidden="true" />
      </div>
      <ul className={classes.cards}>
        {experience.map((job) => (
          <ExperienceItem
            key={job.id}
            title={job.title}
            company={job.company}
            startDate={job.startDate}
            endDate={job.endDate}
            onSelect={() => setSelectedJob(job)}
          />
        ))}
      </ul>
      {selectedJob && (
        <Modal
          title={selectedJob.title}
          onClose={() => setSelectedJob(null)}
        >
          <ExperienceDetails
            company={selectedJob.company}
            startDate={selectedJob.startDate}
            endDate={selectedJob.endDate}
            details={selectedJob.description}
          />
        </Modal>
      )}
    </section>
  );
};

export default ExperienceList;
