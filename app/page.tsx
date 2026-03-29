"use client";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { NoiseBackground } from "@/components/ui/noise-background";
import { ScalesContainer } from "@/components/ui/scales";
import { motion } from "motion/react";

import React from "react";

const Home = () => {
  return (
    <ScalesContainer
      orientation="diagonal"
      size={8}
      containerClassName="h-screen w-full overflow-hidden rounded-lg bg-white  dark:bg-black shadow-sm shadow-black/10 dark:shadow-white/10 ring-1 ring-black/5 flex items-center justify-center flex-col"
    >
      <div className="flex h-full flex-col items-center justify-center gap-4 p-8">
        <motion.div className="relative mx-4 my-4 flex flex-col items-center justify-center gap-4 text-center sm:mx-0 sm:mb-0 sm:flex-row">
          <LayoutTextFlip
            text="Welcome to "
            words={["Aceternity UI", "Fight Club", "The Matrix", "The Jungle"]}
          />
        </motion.div>
        <p className="mt-4 text-center text-base text-neutral-600 dark:text-neutral-400">
          Experience the power of modern UI components that bring your ideas to
          life.
        </p>
        <div className="">
          <NoiseBackground
            containerClassName="w-fit p-2 rounded-full mx-auto mt-10"
            gradientColors={[
              "rgb(255, 100, 150)",
              "rgb(100, 150, 255)",
              "rgb(255, 200, 100)",
            ]}
          >
            <button className="h-full w-full cursor-pointer rounded-full bg-linear-to-r from-neutral-100 via-neutral-100 to-white px-4 py-2 text-black shadow-[0px_2px_0px_0px_var(--color-neutral-50)_inset,0px_0.5px_1px_0px_var(--color-neutral-400)] transition-all duration-100 active:scale-98 dark:from-black dark:via-black dark:to-neutral-900 dark:text-white dark:shadow-[0px_1px_0px_0px_var(--color-neutral-950)_inset,0px_1px_0px_0px_var(--color-neutral-800)]">
              Start Free Trail &rarr;
            </button>
          </NoiseBackground>
        </div>
      </div>
    </ScalesContainer>
  );
};

export default Home;
