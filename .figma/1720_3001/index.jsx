import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.headerLandingPage}>
      <img src="../image/meqkx566-d2hhq8h.svg" className={styles.logo01} />
      <div className={styles.buttonResponsive2}>
        <p className={styles.buttonResponsive}>Ingresar</p>
      </div>
      <div className={styles.buttonResponsive4}>
        <p className={styles.buttonResponsive3}>Crear cuenta</p>
      </div>
    </div>
  );
}

export default Component;
