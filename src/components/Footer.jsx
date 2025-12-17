import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiFacebook,
  FiInstagram,
  FiYoutube,
} from "react-icons/fi";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Rooms", path: "/rooms" },
    
  ];

  const exploreLinks = [
    { name: "Blogs", path: "/blog" },
    { name: "Contact", path: "/contact" },
    { name: "Availability", path: "/booking" },
    
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <footer className="relative bg-[#FAF9F6] border-t border-white/20">
      {/* Top Decorative Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#A0826D]/20 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-24">
        {/* Main Footer Content */}
        <div className="space-y-10 sm:space-y-12 md:space-y-16 mb-10 sm:mb-12 md:mb-16">
          {/* Brand Section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="space-y-4 sm:space-y-5 text-center"
          >
            <Link to="/" className="inline-block group">
              <motion.img
                src="/blacklogo.png"
                alt="Arboreal Resort"
                className="h-14 sm:h-16 md:h-20 lg:h-24 w-auto transition-all duration-500 mx-auto"
                whileHover={{ scale: 1.05 }}
              />
            </Link>
            <p className="text-[#6B6B6B] font-light text-sm sm:text-base leading-relaxed max-w-lg mx-auto px-4">
              Escape to tranquility. Experience luxury amidst nature at Arboreal
              Resort, where every moment is a celebration of serenity and
              elegance.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3 sm:gap-4 justify-center pt-2">
              <motion.a
                href="https://www.facebook.com/people/The-Arboreal-Resort/100083284368649/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 bg-white/50 backdrop-blur-sm rounded-full flex items-center justify-center text-[#6B6B6B] hover:text-white hover:bg-[#1a1a1a] transition-all duration-300 shadow-sm hover:shadow-lg"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiFacebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>
              <motion.a
                href="https://www.instagram.com/arborealresort/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 bg-white/50 backdrop-blur-sm rounded-full flex items-center justify-center text-[#6B6B6B] hover:text-white hover:bg-[#1a1a1a] transition-all duration-300 shadow-sm hover:shadow-lg"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiInstagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>
              <motion.a
                href="https://www.youtube.com/@thearborealresort"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 bg-white/50 backdrop-blur-sm rounded-full flex items-center justify-center text-[#6B6B6B] hover:text-white hover:bg-[#1a1a1a] transition-all duration-300 shadow-sm hover:shadow-lg"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiYoutube className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Links & Contact - Premium 3 Column Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 lg:gap-16 max-w-7xl mx-auto">
            {/* Quick Links */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: 0.1 }}
              className="space-y-4 sm:space-y-5"
            >
              <h3 
                className="font-light text-sm tracking-[0.3em] uppercase text-[#6B6B6B] text-left mb-4 sm:mb-5"
                style={{ letterSpacing: "0.3em" }}
              >
                Quick Links
              </h3>
              <ul className="space-y-3 sm:space-y-3.5 text-left">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-[#6B6B6B] hover:text-[#1a1a1a] transition-colors duration-300 font-light text-sm sm:text-base block group"
                    >
                      <span className="relative">
                        {link.name}
                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#1a1a1a] group-hover:w-full transition-all duration-500"></span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Explore */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
              className="space-y-4 sm:space-y-5"
            >
              <h3 
                className="font-light text-sm tracking-[0.3em] uppercase text-[#6B6B6B] text-left mb-4 sm:mb-5"
                style={{ letterSpacing: "0.3em" }}
              >
                Explore
              </h3>
              <ul className="space-y-3 sm:space-y-3.5 text-left">
                {exploreLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-[#6B6B6B] hover:text-[#1a1a1a] transition-colors duration-300 font-light text-sm sm:text-base block group"
                    >
                      <span className="relative">
                        {link.name}
                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#1a1a1a] group-hover:w-full transition-all duration-500"></span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact (Real details) */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: 0.25 }}
              className="space-y-4 sm:space-y-5"
            >
              <h3 
                className="font-light text-sm tracking-[0.3em] uppercase text-[#6B6B6B] text-left mb-4 sm:mb-5"
                style={{ letterSpacing: "0.3em" }}
              >
                Contact
              </h3>
              <div className="flex flex-col items-start text-left gap-3.5 sm:gap-4">
                <a
                  href="https://maps.app.goo.gl/2EL8NXUZgh4An2NL8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-3 text-[#6B6B6B] hover:text-[#1a1a1a] text-sm sm:text-base font-light transition-colors duration-300 group"
                >
                  <FiMapPin className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 flex-shrink-0" />
                  <span className="max-w-xs leading-relaxed">
                    The Arboreal, Pvt. Road, Gevhande Apati, Lonavala, Maharashtra 412108
                  </span>
                </a>
                <a 
                  href="tel:+918380035320" 
                  className="inline-flex items-center gap-3 text-[#6B6B6B] hover:text-[#1a1a1a] text-sm sm:text-base font-light transition-colors duration-300 group"
                >
                  <FiPhone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span>+918380035320</span>
                </a>
                <a 
                  href="mailto:reservations@thearborealresort.com" 
                  className="inline-flex items-start gap-3 text-[#6B6B6B] hover:text-[#1a1a1a] text-sm sm:text-base font-light transition-colors duration-300 group break-all"
                >
                  <FiMail className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 flex-shrink-0" />
                  <span>reservations@thearborealresort.com</span>
                </a>
                <p className="text-xs sm:text-sm text-[#6B6B6B] font-light mt-1">24/7 Reception</p>
              </div>
            </motion.div>
          </div>

          {/* Old Contact block hidden to avoid duplicate vertical space */}
          <motion.div className="hidden"></motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="pt-8 sm:pt-10 md:pt-12 border-t border-white/20"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-5">
            <p className="text-xs sm:text-sm text-[#6B6B6B] font-light text-center md:text-left leading-relaxed">
              © {new Date().getFullYear()} Arboreal Resort. All rights reserved.
              <span className="hidden sm:inline"> Crafted with love.</span>
            </p>
            {/* <div className="flex items-center gap-4 sm:gap-6 text-xs flex-wrap justify-center">
              <Link
                to="/privacy-policy"
                className="text-gray-500 hover:text-gray-900 transition-colors duration-300 font-light"
              >
                Privacy Policy
              </Link>
              <span className="text-gray-300 hidden sm:inline">|</span>
              <Link
                to="/terms"
                className="text-gray-500 hover:text-gray-900 transition-colors duration-300 font-light"
              >
                Terms & Conditions
              </Link>
              <span className="text-gray-300 hidden sm:inline">|</span>
              <Link
                to="/sitemap"
                className="text-gray-500 hover:text-gray-900 transition-colors duration-300 font-light"
              >
                Sitemap
              </Link>
            </div> */}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;