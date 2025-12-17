import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { FaStar, FaHeart, FaLeaf } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const NewAboutUs = () => {
  const pageRef = useRef(null);
  const leafRef = useRef(null);
  const leafStartRef = useRef(null);
  const leafEndRef = useRef(null);

  // About section refs and state
  const containerRef = useRef(null);
  const imageStackRef = useRef(null);
  const [imageContainerHeight, setImageContainerHeight] = useState(0);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  // Function to handle next testimonial
  const showNextTestimonial = () => {
    setCurrentTestimonialIndex(
      (prevIndex) => (prevIndex + 1) % testimonials.length
    );
  };

  // Function to handle previous testimonial
  const showPrevTestimonial = () => {
    setCurrentTestimonialIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  // Auto-slide effect for mobile testimonials
  useEffect(() => {
    if (window.innerWidth < 768) {
      const timer = setInterval(() => {
        showNextTestimonial();
      }, 4000);

      return () => clearInterval(timer);
    }
  }, [currentTestimonialIndex]);

  // Brand Values data
  const brandValues = [
    {
      id: 1,
      title: "NATURE IMMERSED",
      description: "Experience the tranquility of living among the treetops with breathtaking valley views.",
      image: "https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_1920,f_auto/Arboreal/accommodation/ac2",
    },
    {
      id: 2,
      title: "ECO-CONSCIOUS LUXURY",
      description: "Sustainable tree-house accommodations that harmonize with nature's beauty.",
      image: "https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_1920,f_auto/Arboreal/accommodation/ac",
    },
    {
      id: 3,
      title: "TRANQUIL ESCAPE",
      description: "A serene retreat in the heart of Lonavala's lush green rainforest.",
      image: "https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_1920,f_auto/Arboreal/rooms/Classic_Sunroom_1",
    },
  ];

  // Customer Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Travel Enthusiast · 45 reviews",
      time: "1 week ago",
      review:
        "Arboreal Resort exceeded all expectations! Waking up to the valley views from our tree house was magical. The perfect blend of luxury and nature. We'll definitely be back!",
      rating: 5,
    },
    {
      id: 2,
      name: "Rahul Mehta",
      role: "Nature Lover · 28 reviews",
      time: "2 weeks ago",
      review:
        "The most peaceful escape we've ever experienced. The tree-house accommodations are beautifully designed, and the surrounding rainforest creates such a serene atmosphere. Highly recommend!",
      rating: 5,
    },
    {
      id: 3,
      name: "Ananya Kulkarni",
      role: "Family Traveler · 12 reviews",
      time: "3 weeks ago",
      review:
        "Our family had an amazing time at Arboreal! The kids loved the tree houses, and we adults appreciated the luxury amenities. The valley views are absolutely breathtaking.",
      rating: 5,
    },
    {
      id: 4,
      name: "Vikram Patel",
      role: "Adventure Seeker · 67 reviews",
      time: "1 month ago",
      review:
        "Best tree-house resort in Lonavala! The eco-conscious design, stunning location, and impeccable service made our stay unforgettable. The perfect weekend getaway.",
      rating: 5,
    },
    {
      id: 5,
      name: "Neha Gupta",
      role: "Wellness Enthusiast · 34 reviews",
      time: "3 weeks ago",
      review:
        "Arboreal Resort is a true sanctuary. The tranquil environment, surrounded by nature, was exactly what we needed to recharge. The attention to detail in every aspect is remarkable.",
      rating: 5,
    },
    {
      id: 6,
      name: "Arjun Singh",
      role: "Photography Blogger · 89 reviews",
      time: "2 weeks ago",
      review:
        "As a photographer, I was blown away by the stunning views and unique tree-house architecture. Every corner is Instagram-worthy! The resort truly captures the essence of luxury in nature.",
      rating: 5,
    },
    {
      id: 7,
      name: "Kavya Reddy",
      role: "Couple Traveler · 21 reviews",
      time: "1 week ago",
      review:
        "Our romantic getaway at Arboreal was perfect! The tree houses offer incredible privacy and the valley views are mesmerizing. The staff was attentive and the experience was truly premium.",
      rating: 5,
    },
    {
      id: 8,
      name: "Siddharth Joshi",
      role: "Corporate Retreat · 15 reviews",
      time: "4 weeks ago",
      review:
        "Organized a team retreat here and it was fantastic! The unique accommodations, peaceful environment, and excellent facilities made it a memorable experience for everyone.",
      rating: 5,
    },
  ];

  // Get scroll progress for About section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Transform scroll progress to scale values for images
  const backImageScale = useTransform(scrollYProgress, [0, 1], [0.9, 1.6]);
  const frontImageScale = useTransform(scrollYProgress, [0, 1], [0.85, 1.5]);
  const backImageY = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const frontImageY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const imageVariants = {
    rest: { scale: 1 },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  // Simple scroll-based leaf animation
  const { scrollYProgress: leafScrollProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });

  const leafY = useTransform(leafScrollProgress, [0, 1], [0, 800]);
  const leafX = useTransform(leafScrollProgress, [0, 1], [0, -100]);
  const leafRotation = useTransform(leafScrollProgress, [0, 1], [0, 180]);
  const leafSway = useTransform(
    leafScrollProgress,
    (progress) => Math.sin(progress * 8) * 20
  );

  // About section effects
  useEffect(() => {
    if (imageStackRef.current) {
      setImageContainerHeight(imageStackRef.current.offsetHeight);

      const handleResize = () => {
        setImageContainerHeight(imageStackRef.current.offsetHeight);
      };

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    tl.fromTo(
      ".food-image",
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
      }
    )
      .fromTo(
        ".badge-16",
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "elastic.out(1, 0.5)" },
        "-=0.4"
      )
      .fromTo(
        ".quote-section",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.2"
      );

    gsap.to(".floating-leaf", {
      y: -10,
      rotation: 5,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
      stagger: 0.5,
    });
  }, []);

  return (
    <div ref={pageRef} className="relative">
      {/* ABOUT SECTION */}
      <div
        ref={containerRef}
        className="relative min-h-screen bg-gradient-to-br from-[#FAF9F6] via-white to-[#F8F6F0] overflow-hidden"
      >
        {/* Background Decorative Elements */}
        <div className="absolute top-20 right-10 w-32 h-32 opacity-10">
          <FaLeaf className="w-full h-full text-[#A0826D]" />
        </div>

        <div className="container mx-auto px-6 py-16">
          {/* Header */}
          <motion.div
            className="text-center mt-10"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-playfair font-light text-[#1a1a1a] mb-4 tracking-wider px-4">
              ABOUT ARBOREAL
            </h2>
            <div className="flex items-center justify-center gap-2 md:gap-4 px-4">
              <div className="w-8 md:w-12 h-0.5 bg-[#A0826D]"></div>
              <span className="text-[#A0826D] font-light text-xs md:text-sm tracking-widest">
                NATURE IMMERSED LUXURY
              </span>
              <div className="w-8 md:w-12 h-0.5 bg-[#A0826D]"></div>
            </div>
          </motion.div>

          <div className="flex flex-col items-center gap-8 md:gap-16 mt-8 md:mt-0">
            {/* Image Stack */}
            <div
              className="relative w-full flex justify-center items-center h-[400px] md:h-[600px]"
              ref={imageStackRef}
            >
              {/* Back Image */}
              <motion.div
                className="food-image absolute w-[90%] md:w-[850px] h-[300px] md:h-[550px] z-10"
                style={{
                  top: "40px",
                  left: "50%",
                  transform: "translateX(-50%)",
                }}
              >
                <div className="w-full h-full bg-white rounded-md shadow-2xl overflow-hidden">
                  <motion.img
                    src="/abouthero1.jpg"
                    alt="Tree House Resort"
                    className="w-full h-full object-cover"
                    style={{
                      scale: backImageScale,
                      transformOrigin: "center center",
                      willChange: "transform",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                </div>
              </motion.div>

              {/* Front Image */}
              <motion.div
                className="food-image absolute w-[65%] md:w-[500px] h-[200px] md:h-[350px] z-20"
                style={{
                  top: "260px",
                  right: "2%",
                }}
              >
                <div className="w-full h-full bg-white rounded-md shadow-2xl overflow-hidden">
                  <motion.img
                    src="/abouthero2.png"
                    alt="Valley Views"
                    className="w-full h-full object-cover"
                    style={{
                      scale: frontImageScale,
                      transformOrigin: "center center",
                      willChange: "transform",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                </div>
              </motion.div>

              {/* Badge */}
              <div
                className="badge-16 absolute z-30"
                style={{
                  top: "10px",
                  left: "10px",
                }}
              >
                <div className="relative w-28 h-28 md:w-40 md:h-40">
                  <div className="absolute inset-0 bg-white rounded-full shadow-xl border-4 border-[#A0826D]"></div>
                  <div className="absolute inset-2 bg-gradient-to-br from-[#A0826D] to-[#8B6F5A] rounded-full"></div>

                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <div className="text-[10px] md:text-xs font-light mb-0.5 md:mb-1 tracking-wider">
                      Elevated
                    </div>
                    <div className="text-xl md:text-2xl font-playfair font-light leading-none">
                      By Nature
                    </div>
                    <div className="text-sm md:text-lg font-light italic">
                      Since 2020
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quote Section */}
            <div className="w-full max-w-2xl quote-section mt-8 px-4 md:px-0">
              <div className="relative flex flex-col md:flex-row items-start gap-4">
                {/* Quote Icon */}
                <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-[#A0826D] to-[#8B6F5A] rounded-full flex items-center justify-center shadow-lg mt-2">
                  <FaLeaf className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>

                {/* Quote Text */}
                <div className="flex-grow mt-4 md:mt-10">
                  <p className="text-base md:text-xl text-[#1a1a1a] leading-relaxed font-light">
                    We believe that luxury should harmonize with nature. Every tree house at Arboreal is crafted with care, bringing you{" "}
                    <span className="font-light border-b-2 border-[#A0826D] pb-1">
                      unparalleled tranquility and breathtaking valley views.
                    </span>
                  </p>

                  <div className="flex items-center gap-4 mt-4">
                    <div className="w-12 h-0.5 bg-[#A0826D]"></div>
                    <p className="text-md text-[#A0826D] font-light">Arboreal Resort Team</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BRAND VALUES SECTION */}
      <div className="bg-[#FAF9F6] py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="text-[#A0826D] text-sm font-light tracking-widest mb-2">
              - WHY CHOOSE ARBOREAL -
            </div>
            <h1 className="text-4xl md:text-6xl font-playfair font-light text-[#1a1a1a] tracking-tight">
              OUR COMMITMENT
            </h1>
          </motion.div>

          {/* Values Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {brandValues.map((value, index) => (
              <motion.div
                key={value.id}
                className="bg-white rounded-md overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-[#DDDDDD]"
                variants={cardVariants}
                whileHover={{ y: -5 }}
              >
                {/* Image Container */}
                <motion.div
                  className="relative h-64 overflow-hidden"
                  variants={imageVariants}
                  initial="rest"
                  whileHover="hover"
                >
                  <img
                    src={value.image}
                    alt={value.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4B7A2F]/60 via-transparent to-transparent"></div>
                </motion.div>

                {/* Content */}
                <motion.div
                  className="p-6 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <h3 className="text-xl font-playfair font-light text-[#1a1a1a] mb-4 tracking-wide">
                    {value.title}
                  </h3>
                  <p className="text-[#A0826D] leading-relaxed font-light">
                    {value.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Decorative elements */}
          <motion.div
            className="flex justify-center mt-12"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <div className="w-16 h-1 bg-[#A0826D] rounded-full"></div>
          </motion.div>
        </div>
      </div>

      {/* OUR STORY SECTION */}
      <div className="bg-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            {/* Background text */}
            <div className="hidden lg:block absolute -right-20 top-1/2 transform -translate-y-1/2">
              <span className="text-9xl font-playfair font-light text-[#F8F6F0] opacity-50 transform -rotate-90 whitespace-nowrap">
                ARBOREAL
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left Content */}
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-0.5 bg-[#A0826D]"></div>
                  <span className="text-[#A0826D] font-light text-sm tracking-widest">
                    OUR STORY
                  </span>
                </div>
                <h2 className="text-4xl font-playfair font-light text-[#1a1a1a] mb-6 leading-tight">
                  ELEVATED BY NATURE
                  <br />
                  LUXURY IN THE TREETOPS
                </h2>
                <p className="text-[#A0826D] mb-8 font-light leading-relaxed">
                  At Arboreal Resort, we're passionate about creating the finest tree-house accommodations that harmonize with nature's beauty. Nestled in the heart of Lonavala's lush rainforest, we deliver exceptional comfort and breathtaking valley views in every stay.
                </p>

                {/* Stats Box */}
                <div className="bg-[#FAF9F6] p-6 rounded-md shadow-lg mb-8 inline-block border border-[#A0826D]/20">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl font-playfair font-light text-[#A0826D]">
                      100%
                    </span>
                    <div>
                      <div className="flex text-[#A0826D]">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                      </div>
                      <p className="text-[#A0826D] text-sm font-light">Guest Satisfaction</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[#1a1a1a] font-light">
                  <FaHeart className="text-[#A0826D]" />
                  <span>Trusted by nature lovers and luxury travelers</span>
                </div>
              </div>

              {/* Right Content - Images */}
              <div className="relative h-[400px] sm:h-[600px] mt-8 sm:mt-0">
                <img
                  src="/slider16.webp"
                  alt="Luxury Tree House"
                  className="absolute z-10 w-full h-full object-cover rounded-lg scale-90 sm:scale-100"
                />

                {/* Decorative background circle */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[500px] h-[280px] sm:h-[500px] bg-[#A0826D] rounded-full opacity-10"></div>

                {/* Product images */}
                <img
                  src="/blacklogo2.png"
                  alt="Forest Bathtub Room"
                  className="absolute top-[-5%] sm:top-[-10%] right-[-5%] sm:right-[-20%] w-32 sm:w-48 h-32 sm:h-48 object-cover rounded-full border-4 border-white shadow-xl z-10"
                />

                <img
                  src="/about.png"
                  alt="Private Pool Room"
                  className="absolute -bottom-4 sm:-bottom-8 left-[-10%] sm:left-[-40%] w-32 sm:w-48 h-32 sm:h-48 object-cover rounded-full border-4 border-white shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TESTIMONIALS SECTION */}
      <div className="bg-gradient-to-br from-[#FAF9F6] via-[#F8F6F0] to-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-16">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="text-[#A0826D] text-sm font-light tracking-widest mb-2">
              - GUEST EXPERIENCES -
            </div>
            <h1 className="text-4xl md:text-6xl font-playfair font-light text-[#1a1a1a] tracking-tight">
              WHAT THEY SAY
            </h1>
            <div className="flex items-center justify-center mt-4">
              <div className="flex text-[#A0826D] text-2xl">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <span className="ml-3 text-[#A0826D] font-light">
                5,000+ happy guests experienced nature's luxury
              </span>
            </div>

            {/* Mobile Navigation Arrows */}
            <div className="flex justify-center items-center gap-4 mt-6 md:hidden">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={showPrevTestimonial}
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#A0826D]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={showNextTestimonial}
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#A0826D]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Desktop Infinite Scrolling Testimonials */}
        <div className="relative hidden md:block">
          <motion.div
            className="flex gap-6"
            animate={{
              x: [0, -100 * testimonials.length],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: testimonials.length * 8,
                ease: "linear",
              },
            }}
            whileHover={{
              animationPlayState: "paused",
            }}
            style={{
              width: `${testimonials.length * 2 * 400}px`,
            }}
          >
            {testimonials.map((testimonial) => (
              <motion.div
                key={`desktop-${testimonial.id}`}
                className="flex-shrink-0 w-96 bg-white rounded-md shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 mx-3 border border-[#A0826D]/10"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex text-[#A0826D] mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-sm" />
                  ))}
                </div>
                <p className="text-[#1a1a1a] leading-relaxed mb-4 text-sm line-clamp-4 font-light">
                  "{testimonial.review}"
                </p>
                <div className="border-t border-[#A0826D]/10 pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-light text-[#1a1a1a] text-sm">
                        {testimonial.name}
                      </h4>
                      <p className="text-[#A0826D] text-xs font-light">
                        {testimonial.role}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#A0826D]/60 text-xs font-light">
                        {testimonial.time}
                      </p>
                      <div className="flex items-center mt-1">
                        <div className="w-2 h-2 bg-[#A0826D] rounded-full mr-1"></div>
                        <span className="text-xs text-[#A0826D] font-light">
                          Verified
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            {/* Second set for seamless loop */}
            {testimonials.map((testimonial) => (
              <motion.div
                key={`desktop-second-${testimonial.id}`}
                className="flex-shrink-0 w-96 bg-white rounded-md shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 mx-3 border border-[#A0826D]/10"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex text-[#A0826D] mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-sm" />
                  ))}
                </div>
                <p className="text-[#1a1a1a] leading-relaxed mb-4 text-sm line-clamp-4 font-light">
                  "{testimonial.review}"
                </p>
                <div className="border-t border-[#A0826D]/10 pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-light text-[#1a1a1a] text-sm">
                        {testimonial.name}
                      </h4>
                      <p className="text-[#A0826D] text-xs font-light">
                        {testimonial.role}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#A0826D]/60 text-xs font-light">
                        {testimonial.time}
                      </p>
                      <div className="flex items-center mt-1">
                        <div className="w-2 h-2 bg-[#A0826D] rounded-full mr-1"></div>
                        <span className="text-xs text-[#A0826D] font-light">
                          Verified
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Desktop Gradient Overlays */}
          <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#FAF9F6] to-transparent pointer-events-none z-10"></div>
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#FAF9F6] to-transparent pointer-events-none z-10"></div>
        </div>

        {/* Mobile Single Card View */}
        <div className="md:hidden relative px-4">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonialIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="w-full bg-white rounded-md shadow-lg p-6 mx-auto border border-[#A0826D]/10"
              >
                <div className="flex text-[#A0826D] mb-4">
                  {[...Array(testimonials[currentTestimonialIndex].rating)].map(
                    (_, i) => (
                      <FaStar key={i} className="text-sm" />
                    )
                  )}
                </div>
                <p className="text-[#1a1a1a] leading-relaxed mb-4 text-sm font-light">
                  "{testimonials[currentTestimonialIndex].review}"
                </p>
                <div className="border-t border-[#A0826D]/10 pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-light text-[#1a1a1a] text-sm">
                        {testimonials[currentTestimonialIndex].name}
                      </h4>
                      <p className="text-[#A0826D] text-xs font-light">
                        {testimonials[currentTestimonialIndex].role}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#A0826D]/60 text-xs font-light">
                        {testimonials[currentTestimonialIndex].time}
                      </p>
                      <div className="flex items-center mt-1">
                        <div className="w-2 h-2 bg-[#A0826D] rounded-full mr-1"></div>
                        <span className="text-xs text-[#A0826D] font-light">
                          Verified
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom decorative element */}
        <div className="flex justify-center mt-12">
          <div className="w-16 h-1 bg-gradient-to-r from-[#A0826D] to-[#8B6F5A] rounded-full"></div>
        </div>
      </div>

      {/* Animated Leaf */}
      <motion.div
        className="w-12 h-12 sm:w-20 sm:h-20 pointer-events-none"
        style={{
          position: "fixed",
          top: "80px",
          right: window.innerWidth < 640 ? "20px" : "80px",
          zIndex: 1000,
          x: useTransform([leafX, leafSway], ([x, sway]) => x + sway),
          y: leafY,
          rotate: leafRotation,
          opacity: 1,
        }}
      >
        <FaLeaf className="w-full h-full text-[#A0826D]" />
      </motion.div>
    </div>
  );
};

export default NewAboutUs;