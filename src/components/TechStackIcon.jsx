import React from 'react';

const tileClasses =
  'group w-full p-6 rounded-2xl bg-white/70 backdrop-blur-xl border border-black/5 hover:bg-white/90 transition-all duration-300 ease-in-out flex flex-col items-center justify-center gap-3 hover:scale-105 cursor-pointer shadow-[0_6px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.10)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]/50';

const TechStackIcon = ({ TechStackIcon, Language, count = 0, onSelect }) => {
  const hasProjects = count > 0;
  const label = count === 1 ? '1 project' : `${count} projects`;

  const handleClick = () => {
    // Technologies no project uses yet look the same but do nothing when clicked.
    if (hasProjects) onSelect?.(Language);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={hasProjects ? `Show projects that use ${Language} (${label})` : Language}
      className={tileClasses}
    >
      <div className="relative">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-20 blur transition duration-300"></div>
        <img
          src={TechStackIcon}
          alt=""
          className="relative h-16 w-16 md:h-20 md:w-20 transform transition-transform duration-300"
        />
      </div>
      <span className="text-[#424245] font-semibold text-sm md:text-base tracking-wide group-hover:text-[#1d1d1f] transition-colors duration-300">
        {Language}
      </span>
      {hasProjects && <span className="text-xs text-[#6e6e73]">{label}</span>}
    </button>
  );
};

export default TechStackIcon;
