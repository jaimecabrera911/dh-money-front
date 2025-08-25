import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.iniciarSesiNError}>
      <div className={styles.header}>
        <img src="../image/meqm8cuk-3xstefw.svg" className={styles.logo01} />
        <div className={styles.buttonResponsive2}>
          <p className={styles.buttonResponsive} />
        </div>
      </div>
      <div className={styles.main}>
        <div className={styles.group48}>
          <p className={styles.title}>Ingresá tu contraseña</p>
          <div className={styles.input2}>
            <p className={styles.input} />
            <div className={styles.group1}>
              <div className={styles.ellipse1} />
              <div className={styles.ellipse1} />
              <div className={styles.ellipse1} />
              <div className={styles.ellipse1} />
              <div className={styles.ellipse1} />
              <div className={styles.ellipse1} />
            </div>
          </div>
        </div>
        <div className={styles.buttonInput}>
          <p className={styles.button}>Continuar</p>
        </div>
        <p className={styles.contraseAIncorrectaV}>
          Contraseña incorrecta. Vuelve a intentarlo
        </p>
      </div>
      <div className={styles.footer}>
        <p className={styles.copyright}>© 2022 Digital Money House</p>
      </div>
    </div>
  );
}

export default Component;
