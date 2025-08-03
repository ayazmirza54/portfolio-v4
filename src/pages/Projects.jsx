import { FaGithub, FaServer } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const mainProjects = [
    {
        title: "Text to Content AI",
        image: "https://opengraph.b-cdn.net/production/images/d2191f8c-f07c-494b-854b-281f67c52b6e.png?token=QK8jkkzV7j7xvYLQdz4UvUYMfRqlyDzGNER8TCVsP8c&height=1013&width=1200&expires=33271056025",
        description: "AI-powered tool that converts text into content using Gemini API.",
        live: "https://texttocontent.vercel.app/",
        github: "https://github.com/ayazmirza54/text-to-content-ai/",
        tags: ["React", "Gemini API", "AI"],
    },
    {
        title: "Intellisketch : AI powered drawing tool 🖌️",
        image: "/project_2.png",
        description: "AI-powered drawing app using Google Gemini API and Excalidraw.",
        live: "https://intellisketch.vercel.app/",
        github: "https://github.com/ayazmirza54/intellisketch/",
        tags: ["React", "Gemini API", "Excalidraw"],
    },
    {
        title: "Text/Code Utils.AI",
        image: "/project_1.png",
        description: "Text and Code Utilities: AI-enhanced tool by Google Gemini, offering streamlined text analysis and code generation.",
        live: "https://text-code-util-aiprod.vercel.app/",
        github: "https://github.com/ayazmirza54/text-code-util.aiprod/",
        tags: ["React", "Gemini API", "AI"],
    },
    {
        title: "Chat2pdf using gemini",
        image: "/project_4.png",
        description: "AI-powered app for conversational PDF interaction using Gemini and LangChain.",
        live: "https://chat2pdf-using-gemini.streamlit.app/",
        github: "https://github.com/ayazmirza54/chat2pdf-using-gemini",
        tags: ["Streamlit", "Gemini", "LangChain"],
    },
];

const devopsProjects = [
    {
        title: "📜 UnixBot",
        image: "/unixbot.png",
        description: "UnixBot is a chatbot that can be used to chat about unix commands. It uses the Gemini API to generate responses.",
        live: "https://unix-bot.streamlit.app/",
        github: "https://github.com/ayazmirza54/unixbot",
        tags: ["Streamlit", "Gemini", "Unix"],
    },
    {
        title: "⚒️ QuerySmith",
        image: "/query-smith.png",
        description: "QuerySmith is a chatbot that can be used to generate SQL queries. It uses the Gemini API to generate responses.",
        live: "https://query-smith.streamlit.app/",
        github: "https://github.com/ayazmirza54/chat-with-db",
        tags: ["Streamlit", "Gemini", "SQL"],
    },
    {
        title: "EC2 Manager TUI",
        image: "/ec2-control.gif",
        description: "A CLI tool to manage EC2 instances. It uses the AWS SDK for Python to interact with the AWS API.",
        live: "https://github.com/ayazmirza54/ec2-manager-tui",
        github: "https://github.com/ayazmirza54/ec2-manager-tui",
        tags: ["Python", "AWS", "CLI"],
        icon: <FaServer size={30} />,
    },
    {
        title: "📌 Keep Alive EC2 Script",
        image: "/keep-alive.png",
        description: "This script keeps an EC2 instance alive by pinging it every 10 minutes.",
        github: "https://github.com/ayazmirza54/pingservice",
        tags: ["Python", "AWS", "Script"],
    },
    {
        title: "System Metrics Logging Script",
        image: "/system-metrics.png",
        description: "This script logs system metrics (CPU usage and memory usage) to a PostgreSQL database hosted on Render at regular intervals.",
        github: "https://github.com/ayazmirza54/system-metrics-monitoring-script",
        tags: ["Python", "PostgreSQL", "Monitoring"],
    },
];

const otherProjects = [
    {
        title: "Studysensie",
        description: "Quiz Generator using Gemini AI API",
        github: "https://github.com/ayazmirza54/studysensei/",
        live: "https://studysensei.vercel.app/",
        tags: ["React", "TailwindCSS", "Gemini AI API"],
    },
    {
        title: "Movie-Finder",
        description: "Movie Finder app using the the Movie Database API",
        github: "https://github.com/ayazmirza54/movie-finder",
        live: "https://movie-finder-lake-six.vercel.app/",
        tags: ["JavaScript", "HTML/CSS", "Movie Database API"],
    },
    {
        title: "Stone-Paper-Scissor-Game",
        description: "Stone Paper Scissor Game using React and TailwindCSS",
        live: "https://rock-paper-scrissors.netlify.app/",
        tags: ["HTML/CSS", "JavaScript"],
    },
    {
        title: "Quote-Generator",
        description: "Quote Generator using an external API",
        live: "https://quote-generator-live.netlify.app",
        tags: ["React", "NodeJS", "Axios"],
    },
];

function ProjectCard({ title, image, description, live, github, tags, icon }) {
    return (
        <div className="modern-project-card">
            {image && (
                <div className="modern-project-image">
                    <img src={image} alt={title} />
                </div>
            )}
            <div className="modern-project-content">
                <div className="modern-project-title font-nothing flex items-center gap-2" style={{ fontSize: '1.15rem' }}>
                    {icon}
                    {title}
                </div>
                <div className="modern-project-desc" style={{ fontSize: '0.98rem' }}>{description}</div>
                <div className="modern-project-links">
                    {live && (
                        <a
                            className="modern-btn modern-btn-small"
                            href={live}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Live Demo"
                        >
                            <FiExternalLink size={16} /> Live
                        </a>
                    )}
                    {github && (
                        <a
                            className="modern-btn modern-btn-small"
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="GitHub"
                        >
                            <FaGithub size={16} /> GitHub
                        </a>
                    )}
                </div>
                <div className="modern-project-tags">
                    {tags && tags.map((tag) => (
                        <span className="modern-project-tag" key={tag}>{tag}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function Projects() {
    return (
    <>    <div id="projects" className="portfolio-container" style={{ maxWidth: 900, margin: "0 auto", padding: "2.5rem 1rem 4rem 1rem" }}>
            <div className="text-2xl md:text-3xl font-extrabold capitalize mb-8 font-nothing" style={{ fontSize: '2.1rem' }}>
                <h1>🕸️Webdev 🫱🏽‍🫲🏾 AI🤖 Projects</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {mainProjects.map((proj) => (
                    <ProjectCard key={proj.title} {...proj} />
                ))}
            </div>
            <div className="text-2xl md:text-4xl font-extrabold capitalize mb-8 font-nothing" style={{ fontSize: '2.1rem' }}>
                <h1>Devops Projects</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {devopsProjects.map((proj) => (
                    <ProjectCard key={proj.title} {...proj} />
                ))}
            </div>
            <div className="mt-12">
                <h1 className="text-2xl md:text-4xl font-bold mb-6 font-nothing" style={{ fontSize: '2.1rem' }}>Other Noteworthy Projects</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {otherProjects.map((proj) => (
                        <ProjectCard key={proj.title} {...proj} />
                    ))}
                </div>
            </div>
        </div><br /><br /><br /></>
    );
}