import React from "react";

import styles from "./Me.module.css";
import getImageUrl  from "../../utils.ts";

const Me = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm William</h1>
        <p className={styles.description}>
          Welcome to my personal website. I'm a recent Boston University graduate
          with a BA in Computer Science and Minor in Entrepreneurship and Innovation. 
          As a software engineer I am always trying to improve my programming skills. 
          In this site you will learn about me, see personal projects, and be able to
          contact me. Reach out if you'd like to learn more!
        </p>
        <a href="mailto:myemail@email.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>
      <img
        src={getImageUrl("hero/heroImage.png")}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};

export default Me;