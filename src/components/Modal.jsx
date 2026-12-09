import classes from "./Modal.module.css";
import { useEffect, useRef } from "react";
import { IoClose } from "react-icons/io5";

const Modal = ({ children, title, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={classes.modal}
      aria-labelledby="experience-dialog-title"
      onClose={onClose}
    >
      <header className={classes.header}>
        <div>
          <p className={classes.eyebrow}>Role details</p>
          <h1 id="experience-dialog-title">{title}</h1>
        </div>
        <form method="dialog">
          <button
            type="submit"
            className={classes.close}
            aria-label="Close role details"
            autoFocus
          >
            <IoClose aria-hidden="true" />
          </button>
        </form>
      </header>
      <div className={classes.content}>
        {children}
      </div>
    </dialog>
  );
};

export default Modal;
