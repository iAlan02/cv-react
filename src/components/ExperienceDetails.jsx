import classes from "./ExperienceDetails.module.css";

const ExperienceDetails = ({ company, startDate, endDate, details }) => {
  return (
    <div className={classes.details}>
      <p className={classes.meta}>
        {company} <span aria-hidden="true">·</span> {startDate}–{endDate}
      </p>
      <ul>
        {details.map((desc) => (
          <li key={desc}>{desc}</li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceDetails;
