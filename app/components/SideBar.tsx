"use client";

import { Home, BookOpen, BarChart3, Settings, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const navItems = [
  {
    label: "Home",
    icon: Home,
  },
  {
    label: "Courses",
    icon: BookOpen,
  },
  {
    label: "Analytics",
    icon: BarChart3,
  },
  {
    label: "Settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const [active, setActive] = useState("Home");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      <nav
        className={`
          fixed
          md:static
          h-screen-full
          md:w-64
          
          lg:w-64
          border-r
          border-zinc-800
          bg-zinc-950
          p-4
          transition-transform
          duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
          z-40
        `}
      >
      <div className="mb-10">
        <h1 className="hidden md:block text-xl font-bold text-white">
          LearnX
        </h1>
      </div>

      <ul className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <li key={item.label}>
              <button
                onClick={() => setActive(item.label)}
                className="
                  relative
                  flex
                  items-center
                  gap-3
                  w-full
                  p-3
                  rounded-xl
                  overflow-hidden
                "
              >
                {active === item.label && (
                  <motion.div
                    layoutId="active-nav"
                    className="
                      absolute
                      inset-0
                      bg-zinc-800
                      rounded-xl
                    "
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 25,
                    }}
                  />
                )}

                <Icon
                  size={20}
                  className="relative z-10 text-zinc-300"
                />

                <span
                  className="
                    hidden
                    md:block
                    relative
                    z-10
                    text-zinc-300
                  "
                >
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
    </>
  );
}