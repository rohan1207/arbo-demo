import React, { useState, memo, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const RoomShowcase = memo(() => {
  const navigate = useNavigate();
  const [centerCardIndex, setCenterCardIndex] = useState(0);

  const rooms = [
    {
      id: 1,
      title: "The Classic Sunroom",
      slug: "classic-sunroom",
      images: ["https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_1920,f_auto/Arboreal/rooms/Classic_Sunroom_1"],
    },
    {
      id: 2,
      title: "Forest Bathtub Room",
      slug: "forest-bathtub-room",
      images: ["https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_1920,f_auto/Arboreal/rooms/Forest_Bathtub_07"],
    },
    {
      id: 3,
      title: "Forest Private Pool Room",
      slug: "forest-private-pool-room",
      images: ["https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_1920,f_auto/Arboreal/rooms/Forest_Private_Pool_2"],
    },
    {
      id: 4,
      title: "Luxury Sunroom",
      slug: "luxury-sunroom",
      images: ["https://res.cloudinary.com/dxevy8mea/image/upload/q_auto:best,w_1920,f_auto/Arboreal/rooms/Luxury_Sunroom_Arboreal_01"],
    },
  ];

  const handleRoomClick = useCallback((roomName, roomSlug) => {
    const canonical = roomName.toLowerCase().replace(/ /g, "-");
    navigate("/rooms", {
      state: {
        selectedRoomName: canonical,
        selectedRoomSlug: roomSlug || canonical,
      },
    });
  }, [navigate]);

  const getVisibleCards = () => {
    const leftIndex = (centerCardIndex - 1 + rooms.length) % rooms.length;
    const rightIndex = (centerCardIndex + 1) % rooms.length;

    return [
      { room: rooms[leftIndex], position: "left", index: leftIndex },
      { room: rooms[centerCardIndex], position: "center", index: centerCardIndex },
      { room: rooms[rightIndex], position: "right", index: rightIndex },
    ];
  };

  const goToPrevious = useCallback(() => {
    setCenterCardIndex((prev) => (prev - 1 + rooms.length) % rooms.length);
  }, []);

  const goToNext = useCallback(() => {
    setCenterCardIndex((prev) => (prev + 1) % rooms.length);
  }, []);

  const visibleCards = getVisibleCards();

  return (
    <section className="relative py-16 md:py-20 lg:py-24 bg-gradient-to-b from-[#f8f6f0] to-[#ede9dd] overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-100 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-50 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="font-light text-sm tracking-[0.3em] uppercase text-[#6B6B6B] mb-6">
            Accommodations
          </p>
          <h2 
            className="text-5xl sm:text-6xl font-playfair font-normal text-[#1a1a1a] leading-tight"
            style={{ letterSpacing: "0.02em" }}
          >
            Raising Comfort To The Highest Level
          </h2>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-40 w-12 h-12 md:w-14 md:h-14 
                     bg-white/80 backdrop-blur-md rounded-full shadow-lg 
                     flex items-center justify-center
                     border border-white/60
                     hover:bg-white hover:scale-105 
                     transition-all duration-500 ease-out
                     group"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-gray-700 group-hover:text-gray-900 transition-colors" />
        </button>

        <button
          onClick={goToNext}
          className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-40 w-12 h-12 md:w-14 md:h-14 
                     bg-white/80 backdrop-blur-md rounded-full shadow-lg 
                     flex items-center justify-center
                     border border-white/60
                     hover:bg-white hover:scale-105 
                     transition-all duration-500 ease-out
                     group"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-gray-700 group-hover:text-gray-900 transition-colors" />
        </button>

        {/* Cards Container */}
        <div className="relative h-[320px] md:h-[400px] lg:h-[480px] mb-8 md:mb-10">
          <div className="absolute inset-0 flex items-center justify-center">
            {visibleCards.map(({ room, position }, idx) => {
              const isCenter = position === "center";
              const isLeft = position === "left";
              const isRight = position === "right";
              
              let cardClasses = "absolute transition-all duration-700 ease-out cursor-pointer";
              let transformStyles = {};
              let sizeClasses = "";
              let opacityClasses = "";

              if (isCenter) {
                sizeClasses = "w-[80%] md:w-[65%] lg:w-[62%] h-[280px] md:h-[360px] lg:h-[440px]";
                transformStyles = { 
                  left: '50%', 
                  top: '50%',
                  transform: 'translate(-50%, -50%) scale(1)',
                  zIndex: 30
                };
                opacityClasses = "opacity-100";
              } else if (isLeft) {
                sizeClasses = "w-[42%] md:w-[32%] lg:w-[36%] h-[220px] md:h-[280px] lg:h-[340px]";
                transformStyles = { 
                  left: '5%',
                  top: '50%',
                  transform: 'translate(0, -50%) scale(0.92)',
                  zIndex: 20
                };
                opacityClasses = "opacity-60";
              } else {
                sizeClasses = "w-[42%] md:w-[32%] lg:w-[36%] h-[220px] md:h-[280px] lg:h-[340px]";
                transformStyles = { 
                  right: '5%',
                  top: '50%',
                  transform: 'translate(0, -50%) scale(0.92)',
                  zIndex: 20
                };
                opacityClasses = "opacity-60";
              }

              return (
                <div
                  key={`${room.id}-${position}`}
                  onClick={() => {
                    if (isLeft) goToPrevious();
                    if (isRight) goToNext();
                    if (isCenter) handleRoomClick(room.title, room.slug);
                  }}
                  className={`${cardClasses} ${sizeClasses} ${opacityClasses}`}
                  style={transformStyles}
                >
                  {/* Glass Card */}
                  <div className={`
                    relative w-full h-full rounded-sm overflow-hidden
                    ${isCenter 
                      ? 'shadow-[0_25px_80px_-15px_rgba(0,0,0,0.3)] cursor-pointer' 
                      : 'shadow-[0_15px_40px_-10px_rgba(0,0,0,0.2)]'}
                    ${isCenter ? 'hover:scale-[1.02]' : 'hover:scale-105'}
                    transition-all duration-500
                  `}>
                    {/* Glassmorphism Overlay - Only on sides, not on image */}
                    <div className={`
                      absolute inset-0 
                      ${isCenter 
                        ? 'bg-white/5' 
                        : 'bg-white/20'}
                      border border-white/40
                      transition-all duration-500
                      pointer-events-none
                    `}></div>

                    {/* Image */}
                    <img
                      src={room.images[0]}
                      alt={room.title}
                      className="w-full h-full object-cover"
                      loading={isCenter ? "eager" : "lazy"}
                      decoding="async"
                      fetchPriority={isCenter ? "high" : "low"}
                      style={{ 
                        willChange: 'transform'
                      }}
                    />

                    {/* Gradient Overlay on Sides */}
                    {!isCenter && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>
                    )}

                    {/* Subtle shine effect on center card */}
                    {isCenter && (
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-60"></div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Title */}
        <div className="text-center mt-2 md:mt-2 mb-8 md:mb-10">
          <h3
            onClick={() =>
              handleRoomClick(
                rooms[centerCardIndex].title,
                rooms[centerCardIndex].slug
              )
            }
            className="text-3xl md:text-4xl lg:text-5xl font-playfair font-normal text-[#1a1a1a] 
                       cursor-pointer hover:text-[#2a2a2a] 
                       transition-all duration-300
                       leading-tight"
            style={{ letterSpacing: "0.02em" }}
          >
            {rooms[centerCardIndex].title}
          </h3>
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gray-300"></div>
            <div className="font-light text-sm tracking-[0.3em] uppercase text-[#6B6B6B]">Explore</div>
            <div className="h-px w-12 bg-gray-300"></div>
          </div>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center items-center gap-2 md:gap-3">
          {rooms.map((_, i) => (
            <button
              key={i}
              onClick={() => setCenterCardIndex(i)}
              className={`
                rounded-full transition-all duration-500 ease-out
                ${i === centerCardIndex 
                  ? 'w-10 h-1.5 md:w-12 md:h-2 bg-gray-800 shadow-md' 
                  : 'w-2 h-2 bg-gray-300 hover:bg-gray-400 hover:scale-110'}
              `}
              aria-label={`View ${rooms[i].title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
});

RoomShowcase.displayName = 'RoomShowcase';

export default RoomShowcase;