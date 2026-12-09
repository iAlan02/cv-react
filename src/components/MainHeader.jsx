import { FaEnvelope, FaGithub, FaGlobe, FaLinkedin, FaPhone } from "react-icons/fa";
import profile from "../assets/profile.jpg";

import classes from "./MainHeader.module.css";

const MainHeader = (props) => {
  return (
    <header className={classes.header}>
      <img src={profile} alt="Alan Ruiseco" className={classes.profile} />
      <div className={classes.intro}>
        <p className={classes.eyebrow}>Platform · DevOps · Cloud</p>
        <h1>{props.name}</h1>
        <p className={classes.title}>{props.title}</p>
        <nav className={classes.links} aria-label="Contact and profiles">
          <a href={`mailto:${props.email}`}>
            <FaEnvelope aria-hidden="true" />
            {props.email}
          </a>
          <a href={`tel:${props.phone}`}>
            <FaPhone aria-hidden="true" />
            {props.phone}
          </a>
          <a href={props.linkedin} target="_blank" rel="noreferrer">
            <FaLinkedin aria-hidden="true" />
            LinkedIn
          </a>
          <a href={props.github} target="_blank" rel="noreferrer">
            <FaGithub aria-hidden="true" />
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
};

export default MainHeader;
