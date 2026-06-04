"use client";

import { motion } from "framer-motion";

import {
  Code,
  Globe,
  Database,
  FileCode,
  BookOpen,
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
}

interface Props {
  course: Course;
}

const iconMap = {
  Code,
  Globe,
  Database,
  FileCode,
  BookOpen,
};

export default function CourseCard({
  course,
}: Props) {
  const Icon =
    iconMap[
      course.icon_name as keyof typeof iconMap
    ] || BookOpen;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      whileHover={{
        scale: 1.02,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-zinc-800
        bg-zinc-900
        p-5
      "
    >
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-violet-500/5
          via-transparent
          to-cyan-500/5
        "
      />

      <div className="relative z-10">
        <div
          className="
          mb-4
          flex
          items-center
          justify-between
        "
        >
          <Icon
            size={24}
            className="text-cyan-400"
          />

          <span className="text-sm text-zinc-400">
            {course.progress}%
          </span>
        </div>

        <h3
          className="
          mb-5
          text-lg
          font-semibold
          text-white
        "
        >
          {course.title}
        </h3>

        <div
          className="
          h-3
          overflow-hidden
          rounded-full
          bg-zinc-800
        "
        >
          <motion.div
            initial={{
              width: 0,
            }}
            animate={{
              width: `${course.progress}%`,
            }}
            transition={{
              duration: 1.2,
            }}
            className="
              h-full
              rounded-full
              bg-gradient-to-r
              from-cyan-400
              to-violet-500
            "
          />
        </div>
      </div>
    </motion.article>
  );
}