import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.iniciarSesiNError}>
      <div className={styles.header}>
        <img src="../image/meqli6if-r1jlzw1.svg" className={styles.logo01} />
        <div className={styles.buttonResponsive2}>
          <p className={styles.buttonResponsive} />
        </div>
      </div>
      <div className={styles.main}>
        <div className={styles.group48}>
          <p className={styles.title}>¡Hola! Ingresá tu e-mail</p>
          <div className={styles.input2}>
            <p className={styles.input}>mauricio.brito@digitalhouse.com</p>
          </div>
        </div>
        <div className={styles.buttonInput}>
          <p className={styles.button}>Continuar</p>
        </div>
        <div className={styles.buttonInputGris}>
          <p className={styles.button}>Crear cuenta</p>
        </div>
        <p className={styles.usuarioInexistenteVu}>
          Usuario inexistente. Vuelve a intentarlo
        </p>
      </div>
      <div className={styles.footer}>
        <p className={styles.copyright}>© 2022 Digital Money House</p>
      </div>
    </div>
  );
}

export default Component;
