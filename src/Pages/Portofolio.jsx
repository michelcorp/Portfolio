import React, { useEffect, useState, useCallback, useMemo } from "react";
import { supabase } from "../supabase";
import SwipeableViews from "react-swipeable-views";
import { useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CardProject from "../components/CardProject";
import TechStackIcon from "../components/TechStackIcon";
import AOS from "aos";
import "aos/dist/aos.css";
import Certificate from "../components/Certificate";
import { Code, Award, Boxes, Loader2, X } from "lucide-react";

const ToggleButton = ({ onClick, isShowingMore }) => (
  <button
    onClick={onClick}
    className="
      px-3 py-1.5
      text-slate-300 
      hover:text-white 
      text-sm 
      font-medium 
      transition-all 
      duration-300 
      ease-in-out
      flex 
      items-center 
      gap-2
      bg-white/5 
      hover:bg-white/10
      rounded-md
      border 
      border-white/10
      hover:border-white/20
      backdrop-blur-sm
      group
      relative
      overflow-hidden
    "
  >
    <span className="relative z-10 flex items-center gap-2">
      {isShowingMore ? "See Less" : "See More"}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`
          transition-transform 
          duration-300 
          ${isShowingMore ? "group-hover:-translate-y-0.5" : "group-hover:translate-y-0.5"}
        `}
      >
        <polyline points={isShowingMore ? "18 15 12 9 6 15" : "6 9 12 15 18 9"}></polyline>
      </svg>
    </span>
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-500/50 transition-all duration-300 group-hover:w-full"></span>
  </button>
);

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: { xs: 1, sm: 3 } }}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

// Engineering tech stack shown in the third tab.
const techStacks = [
  { icon: "python.svg", language: "Python" },
  { icon: "matlab.svg", language: "MATLAB" },
  { icon: "ansys.svg", language: "ANSYS" },
  { icon: "solidworks.svg", language: "SolidWorks" },
  { icon: "autocad.svg", language: "AutoCAD" },
  { icon: "onshape.svg", language: "Onshape" },
  { icon: "c++.svg", language: "C++" },
  { icon: "c.svg", language: "C" },
  { icon: "labview.svg", language: "LabVIEW" },
  { icon: "java.svg", language: "Java" },
  { icon: "javascript.svg", language: "JavaScript" },
  { icon: "sql.svg", language: "SQL" },
  { icon: "arduino.svg", language: "Arduino" },
];

// Browser storage can be blocked or hold corrupt data, so every access is guarded.
const readCache = (key) => {
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

const writeCache = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable or full: the site works without the cache.
  }
};

// TechStack is jsonb, but tolerate a JSON string too.
const toList = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
};

// "C/C++" counts for both C and C++; matching ignores case.
const projectUsesTech = (project, language) => {
  const wanted = language.trim().toLowerCase();
  return toList(project.TechStack).some((entry) =>
    String(entry)
      .toLowerCase()
      .split(/[\/,&]/)
      .map((part) => part.trim())
      .includes(wanted)
  );
};

const useIsMobile = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < breakpoint
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [breakpoint]);

  return isMobile;
};

const SectionStatus = ({ label, isLoading, error, itemCount, onRetry }) => {
  if (itemCount > 0) return null;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-3 py-12 text-slate-400">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span>Loading {label}...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 space-y-4" role="alert">
        <p className="text-slate-300">{error}</p>
        <button
          onClick={onRetry}
          className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors text-sm"
        >
          Try again
        </button>
      </div>
    );
  }

  return <p className="text-center py-12 text-slate-400">No {label} to show yet.</p>;
};

export default function FullWidthTabs() {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const [value, setValue] = useState(0);
  const [projects, setProjects] = useState(() => readCache("projects") || []);
  const [certificates, setCertificates] = useState(() => readCache("certificates") || []);
  const [projectsError, setProjectsError] = useState("");
  const [certificatesError, setCertificatesError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const [techFilter, setTechFilter] = useState(null);
  const initialItems = isMobile ? 4 : 6;

  useEffect(() => {
    AOS.init({
      once: false,
    });
  }, []);

  // Each table loads on its own, so one failure never hides the other.
  const loadTable = useCallback(async (table, setItems, setError, cacheKey, label) => {
    try {
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .order("id", { ascending: true });

      if (error) throw error;

      const rows = data || [];
      setItems(rows);
      setError("");
      writeCache(cacheKey, rows);
    } catch (error) {
      console.error(`Error fetching ${table} from Supabase:`, error.message);
      setError(`Could not load ${label}. Please try again.`);
    }
  }, []);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    await Promise.allSettled([
      loadTable("projects", setProjects, setProjectsError, "projects", "projects"),
      loadTable("certificates", setCertificates, setCertificatesError, "certificates", "certificates"),
    ]);
    setIsLoading(false);
  }, [loadTable]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const toggleShowMore = useCallback((type) => {
    if (type === "projects") {
      setShowAllProjects((prev) => !prev);
    } else {
      setShowAllCertificates((prev) => !prev);
    }
  }, []);

  // Clicking a technology jumps to the Projects tab filtered to projects that use it.
  const handleTechSelect = useCallback((language) => {
    setTechFilter(language);
    setShowAllProjects(true);
    setValue(0);
  }, []);

  const clearTechFilter = useCallback(() => {
    setTechFilter(null);
  }, []);

  const techCounts = useMemo(() => {
    const counts = {};
    techStacks.forEach(({ language }) => {
      counts[language] = projects.filter((project) => projectUsesTech(project, language)).length;
    });
    return counts;
  }, [projects]);

  const visibleProjects = useMemo(
    () => (techFilter ? projects.filter((project) => projectUsesTech(project, techFilter)) : projects),
    [projects, techFilter]
  );

  const displayedProjects = showAllProjects ? visibleProjects : visibleProjects.slice(0, initialItems);
  const displayedCertificates = showAllCertificates ? certificates : certificates.slice(0, initialItems);

  return (
    <div className="md:px-[10%] px-[5%] w-full sm:mt-0 mt-[3rem] bg-[#030014] overflow-hidden" id="Portofolio">
      <div className="text-center pb-10" data-aos="fade-up" data-aos-duration="1000">
        <h2 className="inline-block text-3xl md:text-5xl font-bold text-center mx-auto text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
          <span style={{
            color: '#6366f1',
            backgroundImage: 'linear-gradient(45deg, #6366f1 10%, #a855f7 93%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Portfolio Showcase
          </span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2">
          Explore my engineering projects, certifications, and technical expertise. 
          Each section represents a milestone in my mechanical engineering journey.
        </p>
      </div>

      <Box sx={{ width: "100%" }}>
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: "transparent",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "20px",
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "linear-gradient(180deg, rgba(139, 92, 246, 0.03) 0%, rgba(59, 130, 246, 0.03) 100%)",
              backdropFilter: "blur(10px)",
              zIndex: 0,
            },
          }}
          className="md:px-4"
        >
          <Tabs
            value={value}
            onChange={handleChange}
            textColor="secondary"
            indicatorColor="secondary"
            variant="fullWidth"
            sx={{
              minHeight: "70px",
              "& .MuiTab-root": {
                fontSize: { xs: "0.9rem", md: "1rem" },
                fontWeight: "600",
                color: "#94a3b8",
                textTransform: "none",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                padding: "20px 0",
                zIndex: 1,
                margin: "8px",
                borderRadius: "12px",
                "&:hover": {
                  color: "#ffffff",
                  backgroundColor: "rgba(139, 92, 246, 0.1)",
                  transform: "translateY(-2px)",
                  "& .lucide": {
                    transform: "scale(1.1) rotate(5deg)",
                  },
                },
                "&.Mui-selected": {
                  color: "#fff",
                  background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2))",
                  boxShadow: "0 4px 15px -3px rgba(139, 92, 246, 0.2)",
                  "& .lucide": {
                    color: "#a78bfa",
                  },
                },
              },
              "& .MuiTabs-indicator": {
                height: 0,
              },
              "& .MuiTabs-flexContainer": {
                gap: "8px",
              },
            }}
          >
            <Tab
              icon={<Code className="mb-2 w-5 h-5 transition-all duration-300" />}
              label="Projects"
              {...a11yProps(0)}
            />
            <Tab
              icon={<Award className="mb-2 w-5 h-5 transition-all duration-300" />}
              label="Certificates"
              {...a11yProps(1)}
            />
            <Tab
              icon={<Boxes className="mb-2 w-5 h-5 transition-all duration-300" />}
              label="Tech Stack"
              {...a11yProps(2)}
            />
          </Tabs>
        </AppBar>

        <SwipeableViews
          axis={theme.direction === "rtl" ? "x-reverse" : "x"}
          index={value}
          onChangeIndex={setValue}
        >
          <TabPanel value={value} index={0} dir={theme.direction}>
            {techFilter && (
              <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                <span className="text-sm text-gray-400">
                  Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} that use{" "}
                  <span className="font-semibold text-white">{techFilter}</span>
                </span>
                <button
                  type="button"
                  onClick={clearTechFilter}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Show all projects
                </button>
              </div>
            )}
            <SectionStatus
              label="projects"
              isLoading={isLoading}
              error={projectsError}
              itemCount={projects.length}
              onRetry={fetchData}
            />
            {techFilter && projects.length > 0 && visibleProjects.length === 0 && (
              <p className="text-center py-12 text-slate-400">
                None of the published projects list {techFilter} yet.
              </p>
            )}
            <div className="container mx-auto flex justify-center items-center overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5">
                {displayedProjects.map((project, index) => (
                  <div
                    key={project.id || index}
                    data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                    data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                  >
                    <CardProject
                      Img={project.Img}
                      Title={project.Title}
                      Description={project.Description}
                      Link={project.Link}
                      id={project.id}
                    />
                  </div>
                ))}
              </div>
            </div>
            {visibleProjects.length > initialItems && (
              <div className="mt-6 w-full flex justify-start">
                <ToggleButton
                  onClick={() => toggleShowMore('projects')}
                  isShowingMore={showAllProjects}
                />
              </div>
            )}
          </TabPanel>

          <TabPanel value={value} index={1} dir={theme.direction}>
            <SectionStatus
              label="certificates"
              isLoading={isLoading}
              error={certificatesError}
              itemCount={certificates.length}
              onRetry={fetchData}
            />
            <div className="container mx-auto flex justify-center items-center overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3 md:gap-5 gap-4">
                {displayedCertificates.map((certificate, index) => (
                  <div
                    key={certificate.id || index}
                    data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                    data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                  >
                    <Certificate ImgSertif={certificate.Img} />
                  </div>
                ))}
              </div>
            </div>
            {certificates.length > initialItems && (
              <div className="mt-6 w-full flex justify-start">
                <ToggleButton
                  onClick={() => toggleShowMore('certificates')}
                  isShowingMore={showAllCertificates}
                />
              </div>
            )}
          </TabPanel>

          <TabPanel value={value} index={2} dir={theme.direction}>
            <p className="text-center text-sm text-slate-400 mb-6">
              Select a technology to see the projects that use it.
            </p>
            <div className="container mx-auto flex justify-center items-center overflow-hidden pb-[5%]">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-8 gap-5">
                {techStacks.map((stack, index) => (
                  <div
                    key={index}
                    data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                    data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                  >
                    <TechStackIcon
                      TechStackIcon={stack.icon}
                      Language={stack.language}
                      count={techCounts[stack.language] || 0}
                      onSelect={handleTechSelect}
                    />
                  </div>
                ))}
              </div>
            </div>
          </TabPanel>
        </SwipeableViews>
      </Box>
    </div>
  );
}
