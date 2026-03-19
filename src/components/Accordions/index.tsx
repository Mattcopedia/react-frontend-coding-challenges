import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import styles from './index.module.css';

const Accordion = () => {
  const [shouldShow, setShouldShow] = useState<boolean>(false);
  const toggleShow = () => {
    setShouldShow((prev) => !prev);
  };
  return (
    <>
      <div>
        <section className={styles.container}>
          <div className={styles.accordionLabel}>
            <p>what is the package-lock.json</p>
            <FontAwesomeIcon
              onClick={toggleShow}
              className={styles.icon}
              icon={shouldShow ? faChevronUp : faChevronDown}
            />
          </div>{' '}
          <p
            className={`${styles.accordionClose} ${shouldShow ? styles.accordionOpen : ''}`}
          >
            package-lock. json is automatically generated for any operations
            where npm modifies either the node_modules tree, or package. json .
            It describes the exact tree that was generated, such that subsequent
            installs are able to generate identical trees, regardless of
            intermediate dependency updates.
          </p>
        </section>
      </div>
    </>
  );
};

export default Accordion;
