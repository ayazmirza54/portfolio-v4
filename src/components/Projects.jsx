import ProjectCard from "./ProjectCard";

const projects = [
  {
    image: "https://opengraph.b-cdn.net/production/images/d2191f8c-f07c-494b-854b-281f67c52b6e.png?token=QK8jkkzV7j7xvYLQdz4UvUYMfRqlyDzGNER8TCVsP8c&height=1013&width=1200&expires=33271056025",
    title: "Text to Content AI",
    description: "AI-powered tool that converts text into content using Gemini API.",
    liveLink: "https://texttocontent.vercel.app/",
    githubLink: "https://github.com/ayazmirza54/text-to-content-ai/",
    tags: ["React", "Gemini API", "AI"],
  },
  {
    image: "https://opengraph.b-cdn.net/production/images/b2d6052f-69a5-487f-8519-d4fb69b48bc6.jpg?token=TL44GsOZziVTDx_75WKDThbR_iNi4QC7PL0oo10KV7U&height=1080&width=1080&expires=33262599990",
    title: "Intellisketch : AI powered drawing tool 🖌️",
    description: "AI-powered drawing app using Google Gemini API and Excalidraw.",
    liveLink: "https://intellisketch.vercel.app/",
    githubLink: "https://github.com/ayazmirza54/intellisketch/",
    tags: ["React", "Gemini API", "Excalidraw"],
  },
  // ...add more projects here
];

const Projects = () => (
  <div id="projects" className="portfolio-container">
    <div className="text-xl font-extrabold capitalize mb-8">
      <h1>Projects</h1>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {projects.map((proj) => (
        <ProjectCard key={proj.title} {...proj} />
      ))}
    </div>
    {/* ...repeat for other project sections... */}
  </div>
);

export default Projects;