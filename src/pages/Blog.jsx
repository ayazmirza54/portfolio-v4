import { FiExternalLink } from "react-icons/fi";

const blogs = [
    {
        title: "Intellisketch : AI powered drawing tool 🖌️",
        preview: "IntelliSketch: Building an AI-Powered Mathematical Sketching App",
        date: "Oct 12, 2024",
        readTime: "5 min read",
        link: "https://dev.to/ayazmirza54/intellisketch-ai-powered-drawing-tool-3i8e",
        platform: "Dev.to",
    },
    {
        title: "Migrating my app from chatgpt API to Gemini AI API",
        preview: "Migrating my app from chatgpt API to Gemini AI API",
        date: "Sept 14, 2024",
        readTime: "4 min read",
        link: "https://dev.to/ayazmirza54/migrating-my-app-from-chatgpt-api-to-gemini-ai-api-557o",
        platform: "Dev.to",
    },
    {
        title: "🤖 chatGPT on loop➰ using babyAGI and AutoGPT",
        preview: "Using babyAGI and AutoGPT to interact with chatGPT on loop",
        date: "Apr 13, 2023",
        readTime: "6 min read",
        link: "https://dev.to/ayazmirza54/chatgpt-on-loop-using-babyagi-and-autogpt-29c8",
        platform: "Dev.to",
    },
    {
        title: "Text and Code Utilities App using OpenAI API",
        preview: "Building a Text and Code Utilities App using OpenAI API",
        date: "Jan 28, 2023",
        readTime: "7 min read",
        link: "https://dev.to/ayazmirza54/text-and-code-utilities-app-using-openai-api-4m13",
        platform: "Dev.to",
    },
];

export default function Blog() {
    return (
      <>  <div id="blogs" className="portfolio-container" style={{ maxWidth: 900, margin: "0 auto", padding: "2.5rem 1rem 4rem 1rem" }}>
            <div className="text-2xl md:text-4xl font-extrabold capitalize mb-8 font-nothing" style={{ fontSize: '2.1rem' }}>
                <h1>Blogs</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {blogs.map((blog, index) => (
                    <a
                        key={index}
                        href={blog.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="modern-project-card group transition-all"
                        style={{ textDecoration: "none" }}
                    >
                        <div className="modern-project-content" style={{ padding: "1.5rem 1.2rem 1.2rem 1.2rem" }}>
                            <div className="flex justify-between items-start mb-3">
                                <h1 className="modern-project-title font-nothing group-hover:text-brand transition-colors" style={{ fontSize: "1.15rem" }}>
                                    {blog.title}
                                </h1>
                                <FiExternalLink size={22} className="text-white group-hover:text-brand transition-colors" />
                            </div>
                            <div className="modern-project-desc mb-4" style={{ color: "#b3b3b3", fontSize: '0.98rem' }}>
                                {blog.preview}
                            </div>
                            <div className="flex items-center justify-between text-sm" style={{ fontSize: '0.95rem' }}>
                                <div className="flex items-center gap-2 text-gray-500">
                                    <span>{blog.date}</span>
                                    <span>•</span>
                                    <span>{blog.readTime}</span>
                                </div>
                                <span className="pill font-nothing" style={{ background: "#23272f", color: "#fff", fontSize: "0.85rem" }}>
                                    {blog.platform}
                                </span>
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </div> <br /><br /><br /></>
    );
   
   }