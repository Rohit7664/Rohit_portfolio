import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useMemo, useState } from "react";

const IntroAnimation = ({ onFinish }) => {
  const greetings = useMemo(
    () => [
      "Hello",
      "नमस्ते",
      "Hola",
      "Bonjour",
      "Ciao",
      "Olá",
      "Здравствуйте",
      "Merhaba",
      "Γειά",
      "Hej",
      "Hallo",
      "Salam",
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (index < greetings.length - 1) {
      const id = setInterval(() => {
        setIndex(index + 1);
      }, 200);
      return () => clearInterval(id);
    } else {
      const t = setTimeout(() => {
        setVisible(false);
      }, 200);
      return () => clearTimeout(t);
    }
  }, [index, greetings.length]);

  return (
    <div>
      <AnimatePresence onExitComplete={onFinish}>
        {visible && (
          <motion.div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black text-white overflow-hidden"
            initial={{ y: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              y: "100%",
              transition: { duration: 0.12, ease: [0.22, 1, 0.36, 1] },
            }}
            transition={{ duration: 0.12 }}
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold lg:text-8xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.12 }}
            >
              {greetings[index]}
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default IntroAnimation;
