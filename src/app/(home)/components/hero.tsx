"use client";

import styles from "../home.module.scss";
import Image from "next/image";
import bg from "@/assets/images/bg-1.webp";
import bg2 from "@/assets/images/bg-2.webp";
import overlay from "@/assets/images/overlay-1.webp";
import overlay2 from "@/assets/images/overlay-2.webp";
import overlay3 from "@/assets/images/overlay-3.webp";
import logo from "@/assets/images/logo.webp";
import gate from "@/assets/images/gate.webp";
import wheel from "@/assets/images/wheel.webp";
import zeus from "@/assets/images/zeus.webp";
import spinButton from "@/assets/images/spin-button.webp";
import buttonMob from "@/assets/images/button-mob.webp";
import win1 from "@/assets/images/win-1.webp";
import win2 from "@/assets/images/win-2.webp";
import button1 from "@/assets/images/button-1.webp";
import button2 from "@/assets/images/button-2.webp";

import classNames from "classnames";
import { useState } from "react";
import useMobile from "@/app/hooks/useMobile";

import { motion, AnimatePresence, Variants } from "framer-motion";

const fadeScreen: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

const Hero = () => {
  const isMobile = useMobile(930);

  const [screen, setScreen] = useState<"spin" | "win1" | "win2">("spin");
  const [rotation, setRotation] = useState(0);
  const [spinCount, setSpinCount] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const TARGETS = {
    win1: 1440,
    win2: 1260,
  };
  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);

    const isFirstSpin = spinCount === 0;
    const targetKey = isFirstSpin ? "win1" : "win2";

    const targetDeg = TARGETS[targetKey];
    const spins = 4;

    const normalized = rotation % 360;
    const delta = (360 - normalized + targetDeg) % 360;

    const totalRotation = rotation + spins * 360 + delta;

    setRotation(totalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setScreen(targetKey);
      setSpinCount((prev) => prev + 1);
    }, 3000);
  };

  const handleSpinAgain = () => {
    setScreen("spin");
    setIsSpinning(false);
    setRotation(0);
  };
  const bgImage = screen === "spin" ? bg : bg2;
  const overlayImage =
    screen === "spin" ? overlay : screen === "win1" ? overlay2 : overlay3;

  return (
    <section className={styles["hero"]}>
      <AnimatePresence mode="wait">
        <motion.div
          key={bgImage.src}
          className={styles["hero__bg"]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Image src={bgImage} alt="bg" width={1920} height={1080} />
        </motion.div>
      </AnimatePresence>

      {/* OVERLAY */}
      <AnimatePresence mode="wait">
        <motion.div
          key={overlayImage.src}
          className={styles["hero__overlay"]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Image src={overlayImage} alt="overlay" width={1920} height={1080} />
        </motion.div>
      </AnimatePresence>

      <div className={styles["hero__logo"]}>
        <Image src={logo} alt="logo" width={268} height={126} />
      </div>

      <AnimatePresence mode="wait">
        {screen === "spin" && (
          <motion.div
            key="spin"
            variants={fadeScreen}
            initial="initial"
            animate="animate"
            exit="exit"
            className={styles["hero__inner"]}
          >
            <div className={styles["heroSpin"]}>
              <div className={styles["heroSpin__top"]}>
                <Image src={gate} alt="gate" width={464} height={257} />
              </div>

              <div className={styles["heroSpin__wheel"]}>
                <motion.div
                  animate={{ rotate: rotation }}
                  transition={{
                    duration: 3,
                    ease: [0.33, 1, 0.68, 1],
                  }}
                >
                  <Image src={wheel} alt="wheel" width={841} height={851} />
                </motion.div>

                {!isMobile && (
                  <button
                    type="button"
                    className={styles["heroSpin__button"]}
                    onClick={handleSpin}
                  >
                    <Image
                      src={spinButton}
                      alt="spin"
                      width={278}
                      height={285}
                    />
                  </button>
                )}
              </div>
            </div>

            {isMobile ? (
              <button
                type="button"
                className={styles["heroSpin__button"]}
                onClick={handleSpin}
              >
                <Image src={buttonMob} alt="spin" width={211} height={104} />
              </button>
            ) : (
              <div className={styles["heroImage"]}>
                <Image src={zeus} alt="zeus" width={851} height={1080} />
              </div>
            )}
          </motion.div>
        )}

        {screen === "win1" && (
          <motion.div
            key="win1"
            variants={fadeScreen}
            initial="initial"
            animate="animate"
            exit="exit"
            className={styles["heroMain"]}
          >
            <div className={styles["heroMain__win"]}>
              <Image src={win1} alt="win" width={1038} height={692} />
            </div>

            <button
              type="button"
              className={styles["heroMain__button"]}
              onClick={handleSpinAgain}
            >
              <Image src={button1} alt="spin again" width={610} height={170} />
            </button>
          </motion.div>
        )}

        {screen === "win2" && (
          <motion.div
            key="win2"
            variants={fadeScreen}
            initial="initial"
            animate="animate"
            exit="exit"
            className={classNames(styles["heroMain"], styles["big"])}
          >
            <div className={styles["heroMain__win"]}>
              <Image src={win2} alt="win" width={1054} height={692} />
            </div>

            <button type="button" className={styles["heroMain__button"]}>
              <Image src={button2} alt="claim bonus" width={664} height={185} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
