import React, { memo, useEffect, useRef, useState } from "react";

const AccommodationCards = memo(() => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  const accommodations = [
    {
      id: 1,
      image: "https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_1920,f_auto/Arboreal/accommodation/ac2",
      category: "ACCOMMODATION",
      title: "The Tree-House Resort",
      description:
        "Our elevated structures bring you to the treetops of the valley, offering an unparalleled experience akin to the best tree house in Lonavala. With the lush green rainforest as your backdrop, the view is truly mesmerizing and calming.",
    },
    {
      id: 2,
      image: "https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_1920,f_auto/Arboreal/accommodation/ac",
      category: "ACCOMMODATION",
      title: "The Amazing Nature",
      description:
        "Our elevated structures bring you to the treetops of the valley, offering an unparalleled experience akin to the best tree house in Lonavala. With the lush green rainforest as your backdrop, the view is truly mesmerizing and calming.",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      const windowHeight = window.innerHeight;

      // Calculate scroll progress through the section
      const progress = Math.max(
        0,
        Math.min(1, (windowHeight - sectionTop) / (windowHeight + sectionHeight))
      );

      setScrollProgress(progress);

      // Parallax effect for each card
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const cardRect = card.getBoundingClientRect();
        const cardCenter = cardRect.top + cardRect.height / 2;
        const windowCenter = windowHeight / 2;
        const distance = (cardCenter - windowCenter) / windowHeight;
        
        const img = card.querySelector('img');
        if (img) {
          img.style.transform = `scale(${1.1 - Math.abs(distance) * 0.05}) translateY(${distance * -30}px)`;
        }

        // Fade and slide effect based on viewport position
        const fadeProgress = Math.max(0, Math.min(1, (windowHeight - cardRect.top) / windowHeight));
        card.style.opacity = fadeProgress;
        card.style.transform = `translateY(${(1 - fadeProgress) * 50}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 sm:py-24 md:py-32 lg:py-40 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden"
      style={{
        background: `linear-gradient(180deg, 
          #f5f3ed 0%, 
          #ebe8df ${scrollProgress * 50}%, 
          #f5f3ed 100%)`
      }}
    >
      {/* Decorative Elements */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-20"
        style={{
          transform: `translate(${scrollProgress * 100}px, ${scrollProgress * -50}px) scale(${1 + scrollProgress * 0.3})`
        }}
      />
      <div 
        className="absolute bottom-0 left-0 w-96 h-96 bg-green-100 rounded-full blur-3xl opacity-20"
        style={{
          transform: `translate(${scrollProgress * -100}px, ${scrollProgress * 50}px) scale(${1 + scrollProgress * 0.3})`
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header with Scroll Effect */}
        <div 
          className="text-center mb-16 md:mb-24"
          style={{
            opacity: Math.max(0.3, 1 - scrollProgress * 0.5),
            transform: `translateY(${scrollProgress * -30}px)`
          }}
        >
          <div className="inline-block mb-4">
            <div className="flex items-center gap-4">
              <div className="h-px w-12 bg-gray-400"></div>
              <span className="text-xs tracking-[0.3em] text-gray-500 font-light uppercase">
                Discover
              </span>
              <div className="h-px w-12 bg-gray-400"></div>
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-gray-900 mb-4">
            Your Sanctuary
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          {accommodations.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => (cardRefs.current[index] = el)}
              className="group opacity-0"
              style={{
                transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
              }}
            >
              {/* Card Container with Hover Lift */}
              <div className="relative transition-all duration-700 ease-out group-hover:-translate-y-2">
                {/* Image Container with Overflow Effects */}
                <div className="relative overflow-hidden mb-6 sm:mb-8 rounded-2xl shadow-lg group-hover:shadow-2xl transition-shadow duration-700">
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10" />
                  
                  {/* Image with Parallax */}
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-[320px] sm:h-[400px] md:h-[550px] object-cover transition-all duration-1000 ease-out"
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      style={{ 
                        willChange: 'transform',
                        transformOrigin: 'center center'
                      }}
                    />
                  </div>

                  {/* Animated Border */}
                  <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/30 transition-all duration-700 rounded-2xl pointer-events-none" />

                  {/* Category Badge */}
                  <div className="absolute top-6 left-6 z-20 backdrop-blur-md bg-white/80 px-4 py-2 rounded-full transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-[10px] tracking-[0.25em] text-gray-800 font-medium uppercase">
                      {item.category}
                    </p>
                  </div>
                </div>

                {/* Content with Staggered Animation */}
                <div className="space-y-4 sm:space-y-5 px-2">
                  {/* Decorative Line */}
                  <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    <div className="h-px w-8 bg-gray-300 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                    <div className="h-1 w-1 rounded-full bg-gray-400" />
                  </div>

                  {/* Title with Letter Spacing Effect */}
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-gray-900 leading-tight tracking-tight group-hover:tracking-wide transition-all duration-700">
                    {item.title}
                  </h3>

                  {/* Description with Reveal Effect */}
                  <div className="relative overflow-hidden">
                    <p className="text-gray-600 leading-relaxed font-light text-sm md:text-base max-w-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-700 delay-100">
                      {item.description}
                    </p>
                  </div>

                  {/* Explore Link */}
                  <div className="pt-2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                    <span className="inline-flex items-center gap-2 text-sm tracking-wider text-gray-800 font-light uppercase group-hover:gap-4 transition-all duration-500">
                      Explore
                      <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button with Magnetic Effect */}
        <div className="flex justify-center mt-16 sm:mt-20 md:mt-28">
          <a href="/rooms">
            <button 
              className="group relative px-10 sm:px-12 py-4 sm:py-5 overflow-hidden rounded-full border border-gray-900 hover:border-transparent transition-all duration-700"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
              style={{ transition: 'transform 0.3s ease-out' }}
            >
              {/* Button Text */}
              <span className="relative z-10 text-xs sm:text-sm tracking-[0.2em] text-gray-900 font-light uppercase transition-colors duration-500 group-hover:text-white flex items-center gap-3">
                View all accommodation
                <svg className="w-4 h-4 transform group-hover:translate-x-2 group-hover:rotate-45 transition-all duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>

              {/* Animated Background */}
              <div className="absolute inset-0 bg-gray-900 transform scale-0 group-hover:scale-100 transition-transform duration-700 ease-out rounded-full" 
                style={{ transformOrigin: 'center' }}
              />
              
              {/* Shimmer Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </div>
            </button>
          </a>
        </div>
      </div>
    </section>
  );
});

AccommodationCards.displayName = 'AccommodationCards';

export default AccommodationCards;