import { ImProfile } from "react-icons/im";
import classes from "./ProfessionalResume.module.css";

const ProfessionalResume = (props) => {
  return (
    <section className={classes.summary} aria-labelledby="summary-heading">
      <div className={classes.heading}>
        <ImProfile aria-hidden="true" />
        <h2 id="summary-heading">Profile</h2>
      </div>
      <p>{props.about}</p>
    </section>
  );
};

export default ProfessionalResume;
