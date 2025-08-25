import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.registroExitoso}>
      <img src="../image/meqp5tbb-n0btbkd.svg" className={styles.navbar} />
      <div className={styles.main}>
        <div className={styles.group644}>
          <p className={styles.title}>Registro Exitoso</p>
          <img src="../image/meqp5tbb-cn2esfo.svg" className={styles.check} />
          <p className={styles.errorMessage}>
            Hemos enviado un correo de confirmación para validar tu email, por favor
            revisalo para iniciar sesión
          </p>
        </div>
        <div className={styles.buttonInput}>
          <p className={styles.button}>Continuar</p>
        </div>
      </div>
      <div className={styles.footer}>
        <p className={styles.copyright}>© 2022 Digital Money House</p>
      </div>
    </div>
  );
}

export default Component;
