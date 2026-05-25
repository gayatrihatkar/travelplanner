import React from "react";
import type { Destination } from "../../types";

interface CardProps {
  destination: Destination;
  onSelect: (destination: Destination) => void;
}

const Card: React.FC<CardProps> = ({ destination, onSelect }) => {

  const handleWatchVideo = () => {
    if (!destination.youtubeVideoId) return;

    const youtubeUrl = `https://www.youtube.com/watch?v=${destination.youtubeVideoId}`;
    window.open(youtubeUrl, "_blank");
  };

  return (
    <div className="bg-black bg-opacity-40 rounded-lg overflow-hidden shadow-lg transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">

      {/* 🖼 IMAGE + PLAN TRIP */}
      <button
        type="button"
        onClick={() => onSelect(destination)}
        className="block w-full h-56 relative group focus:outline-none rounded-t-lg"
        aria-label={`Plan a trip to ${destination.name}`}
      >
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
          <span className="text-white text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Plan Trip
          </span>
        </div>
      </button>

      {/* 📄 CONTENT */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-bold text-xl mb-2 text-white">
          {destination.name}
        </h3>

        <p className="text-gray-300 text-base mb-4 flex-grow">
          {destination.description}
        </p>

        {/* 🏷 TAGS */}
        <div className="flex flex-wrap gap-2">
          {destination.tags.map(tag => (
            <span
              key={tag}
              className="bg-secondary bg-opacity-80 text-white text-xs font-semibold px-2.5 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 🎥 WATCH VIDEO */}
        <div className="mt-4 pt-4 border-t border-gray-700">
          <button
            type="button"
            onClick={handleWatchVideo}
            className="w-full bg-primary text-white font-semibold py-2 px-3 rounded-md transition-colors duration-300 hover:bg-secondary flex items-center justify-center gap-2"
          >
            <i className="fa-brands fa-youtube"></i>
            Watch Video
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
