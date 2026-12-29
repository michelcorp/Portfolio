import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight } from 'lucide-react';

const isRealUrl = (value) =>
  typeof value === 'string' &&
  /^https?:\/\//i.test(value.trim()) &&
  !/REPLACE_WITH/i.test(value);

const CardProject = ({ Img, Title, Description, Link: ProjectLink, id }) => {
  const hasDemo = isRealUrl(ProjectLink);
  const hasImage = isRealUrl(Img) || (typeof Img === 'string' && Img.startsWith('/'));

  return (
    <div className="group relative w-full">
      <div className="relative overflow-hidden rounded-2xl bg-white/70 backdrop-blur-xl border border-black/5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_14px_44px_rgba(0,0,0,0.10)]">
        <div className="relative p-5 z-10">
          {hasImage && (
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={Img}
                alt={Title}
                loading="lazy"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          )}

          <div className="mt-4 space-y-3">
            <h3 className="text-xl font-semibold tracking-tight text-[#1d1d1f]">
              {Title}
            </h3>

            <p className="text-[#424245] text-sm leading-relaxed line-clamp-3">
              {Description}
            </p>

            <div className="pt-4 flex items-center justify-between">
              {hasDemo ? (
                <a
                  href={ProjectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-[#0066cc] hover:text-[#004f9f] transition-colors duration-200"
                >
                  <span className="text-sm font-medium">Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="text-[#6e6e73] text-sm">No public demo</span>
              )}

              {id ? (
                <Link
                  to={`/project/${id}`}
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#1d1d1f] text-white transition-all duration-200 hover:bg-black hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#0071e3]/50"
                >
                  <span className="text-sm font-medium">Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <span className="text-[#6e6e73] text-sm">Details unavailable</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardProject;
