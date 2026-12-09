import classes from "./ExperienceItem.module.css";

const ExperienceItem = ({ title, company, startDate, endDate, onSelect }) => {
  return (
    <li>
      <button
        type="button"
        className={classes.card}
        onClick={onSelect}
        aria-haspopup="dialog"
      >
        <span className={classes.dates}>
          {startDate} <span aria-hidden="true">—</span> {endDate}
        </span>
        <span className={classes.title}>{title}</span>
        <span className={classes.company}>{company}</span>
        <span className={classes.action}>
          View role details <span aria-hidden="true">↗</span>
        </span>
      </button>
    </li>
  );
};

export default ExperienceItem;
