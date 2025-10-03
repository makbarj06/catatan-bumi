"use client";

import * as React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

const Navbar1 = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="flex justify-center w-full pt-3">
      <div className="flex items-center justify-center px-3 py-1 bg-white/20 backdrop-blur-xl rounded-full border border-white/10 w-fit relative">
        {/* Desktop Navigation - centered items */}
        <nav className="hidden md:flex items-center space-x-5">
          {["Home", "Pricing", "Docs", "Projects", "Contact"].map((item) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              whileHover={{ scale: 1.05 }}
            >
              <a
                href="#"
                className="text-sm text-white hover:text-gray-100 transition-colors font-medium flex items-center drop-shadow-sm"
              >
                {item}
              </a>
            </motion.div>
          ))}
        </nav>

        {/* Mobile Menu Button - now inside the navbar box */}
        <motion.button
          className="md:hidden  flex items-center justify-center h-6"
          onClick={toggleMenu}
          whileTap={{ scale: 0.9 }}
        >
          <Menu className="h-5 w-5 text-white" />
        </motion.button>
      </div>
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/30 backdrop-blur-md z-50 pt-16 px-4 md:hidden"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <motion.button
              className="absolute top-4 right-4 p-1"
              onClick={toggleMenu}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <X className="h-5 w-5 text-white drop-shadow" />
            </motion.button>
            <div className="flex flex-col space-y-4 pt-8">
              {["Home", "Pricing", "Docs", "Projects"].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 + 0.1 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <a
                    href="#"
                    className="text-base text-white font-medium drop-shadow"
                    onClick={toggleMenu}
                  >
                    {item}
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export { Navbar1 };
