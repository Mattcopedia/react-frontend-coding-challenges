import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import styles from './index.module.css';

const TextModal = () => {
  const [open, setOpen] = useState<boolean>(false);
  const openModal = () => {
    setOpen(true);
  };
  const closeModal = () => {
    setOpen(false);
  };
  // useEffect(() => {
  //   const timer = setTimeout(openModal, 1000);
  //   return () => clearTimeout(timer);
  // }, []);

  return (
    <>
      <div className={styles.container}>
        <div
          className={`${styles.backdrop} ${open ? styles.backdropOpen : ''}`}
          onClick={closeModal}
        />
        {open && (
          <div
            className={`${styles.modalPopup} ${open ? styles.modalPopupOpen : ''}`}
          >
            {/* <p onClick={closeModal} className={styles.closeModalIcon}>
              X
            </p> */}
            <FontAwesomeIcon
              className={styles.closeModalIcon}
              onClick={closeModal}
              icon={faXmark}
            />
            <h2>The modal is open</h2>
          </div>
        )}
        <div>
          <button onClick={openModal} className={styles.modalButton}>
            Open Modal
          </button>
        </div>
      </div>
    </>
  );
};

export default TextModal;
