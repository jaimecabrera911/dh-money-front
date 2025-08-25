import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.landingPage}>
      <div className={styles.maskGroup}>
        <div className={styles.autoWrapper}>
          <div className={styles.rectangle657}>
            <p className={styles.deAhoraEnAdelanteHac}>
              De ahora en adelante, hacés más con tu dinero
            </p>
            <p className={styles.tuNuevaBilleteraVirt3}>
              <span className={styles.tuNuevaBilleteraVirt}>Tu nueva&nbsp;</span>
              <span className={styles.tuNuevaBilleteraVirt2}>
                billetera virtual
              </span>
            </p>
          </div>
          <div className={styles.main} />
          <div className={styles.headerLandingPage}>
            <img src="../image/meqkmf8h-s0h3r14.svg" className={styles.logo01} />
            <div className={styles.buttonResponsive2}>
              <p className={styles.buttonResponsive}>Ingresar</p>
            </div>
            <div className={styles.buttonResponsive4}>
              <p className={styles.buttonResponsive3}>Crear cuenta</p>
            </div>
          </div>
          <div className={styles.cardLanding}>
            <p className={styles.transferDinero}>Transferí dinero&nbsp;</p>
            <div className={styles.line49} />
            <p className={styles.desdeDigitalMoneyHou}>
              Desde Digital Money House vas a poder transferir dinero a otras
              cuentas, asi como también recibir transferencias y nuclear tu capital
              en nuestra billetera virtual
            </p>
          </div>
          <div className={styles.cardLanding2}>
            <p className={styles.transferDinero}>Pago de servicios</p>
            <div className={styles.line49} />
            <p className={styles.desdeDigitalMoneyHou}>
              Pagá mensualmente los servicios en 3 simples clicks. Facil, rápido y
              conveniente. Olvidate de las facturas en papel
            </p>
          </div>
        </div>
        <div className={styles.footer}>
          <p className={styles.copyright}>© 2022 Digital Money House</p>
        </div>
      </div>
    </div>
  );
}

export default Component;
