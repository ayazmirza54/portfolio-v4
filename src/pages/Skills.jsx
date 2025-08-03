import {
    SiJavascript, SiHtml5, SiCss3, SiMarkdown, SiReact, SiBootstrap, SiTailwindcss, SiMysql, SiPostgresql, SiCanva, SiFigma, SiAnsible, SiNotion, SiGit, SiGrafana, SiOpenai
} from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { DiNodejs } from "react-icons/di";
import { SiExpress } from "react-icons/si";
import { FcFactoryBreakdown } from "react-icons/fc";
import { FaRegFileCode, FaRobot, FaRegCircle } from "react-icons/fa";
import { TbBrandNextjs } from "react-icons/tb";
import { MdDashboard } from "react-icons/md";
const technologies = {
    "Languages": [
        { name: "JavaScript", icon: <SiJavascript color="#f7df1e" /> },
        { name: "HTML5", icon: <SiHtml5 color="#e34c26" /> },
        { name: "CSS3", icon: <SiCss3 color="#1572b6" /> },
        { name: "Markdown", icon: <SiMarkdown color="#000" /> },
        { name: "Shell Script", icon: <FaRegFileCode color="#4EAA25" /> },
        { name: "C++", icon: <FaRegFileCode color="#00599C" /> }, // fallback
        { name: "C", icon: <FaRegFileCode color="#555" /> },       // fallback
    ],
    "Frameworks & Libraries": [
        { name: "React", icon: <SiReact color="#61dafb" /> },
        { name: "React Router", icon: <SiReact color="red" /> }, // fallback
        { name: "Express.js", icon: <SiExpress color="#000" /> },      // fallback
        { name: "Node.js", icon: <FaNodeJs color="#3C873A" /> },      // fallback
        { name: "Bootstrap", icon: <SiBootstrap color="#7952b3" /> },
        { name: "TailwindCSS", icon: <SiTailwindcss color="#38bdf8" /> },
        { name: "Next.js", icon: <TbBrandNextjs color="#fff" /> },
    ],
    "Databases": [
        { name: "MySQL", icon: <SiMysql color="#4479A1" /> },
        { name: "PostgreSQL", icon: <SiPostgresql color="#336791" /> },
    ],
    "Tools & Platforms": [
        { name: "Canva", icon: <SiCanva color="#00C4CC" /> },
        { name: "Figma", icon: <SiFigma color="#F24E1E" /> },
        { name: "Ansible", icon: <SiAnsible color="#EE0000" /> },
        { name: "Notion", icon: <SiNotion color="#000" /> },
        { name: "Git", icon: <SiGit color="#F05032" /> },
        { name: "Ab Initio ETL tool", icon: <FcFactoryBreakdown /> },
        { name: "Power BI", icon: <MdDashboard color="#F2C811" /> },
        { name: "Grafana", icon: <SiGrafana color="#F46800" /> },
        { name: "Control Center", icon: <FaRegCircle color="#888" /> },
        { name: "Gemini AI", icon: <FaRobot color="#00BFFF" /> },
        { name: "Claude AI", icon: <FaRobot color="#FFD700" /> },
        { name: "OpenAI ChatGPT", icon: <SiOpenai color="#10a37f" /> },
    ],
};

export default function Skills() {
    return (
      <>  <div className="skills-page">
            <h1 className="skills-title font-nothing" style={{ fontSize: '2.1rem' }}>Skills <span className="skills-subtitle">Which I use? See below</span></h1>
            <p className="skills-intro" style={{ fontSize: '1.08rem' }}>
                My main Tech stack is <span className="pill font-nothing">React</span> with <span className="pill font-nothing">TailwindCSS</span> for styling, backend with <span className="pill font-nothing">Node.js</span> and <span className="pill font-nothing">Express.js</span>, and databases like <span className="pill font-nothing">MySQL</span> and <span className="pill font-nothing">PostgreSQL</span>. I use <span className="pill font-nothing">Ab Initio ETL tool</span> for data processing, <span className="pill font-nothing">Ansible</span> for automation, and <span className="pill font-nothing">Gemini AI</span>, <span className="pill font-nothing">Claude AI</span>, <span className="pill font-nothing">OpenAI ChatGPT</span> for AI-powered workflows.
            </p>
            <div className="skills-section-list">
                {Object.entries(technologies).map(([section, skills]) => (
                    <div key={section} className="skills-section">
                        <div className="skills-section-title font-nothing" style={{ fontSize: '1.1rem' }}>&lt;{section}/&gt;</div>
                        <div className="skills-list">
                            {skills.map((tech) => (
                                <span className="pill" key={tech.name} style={{ fontSize: '0.98rem' }}>
                                    <span className="pill-icon">{tech.icon}</span>
                                    {tech.name}
                                </span>
                            ))}
                        </div>
                    </div>

                ))}
            </div>
        </div><br /><br /><br /></>
    );
}