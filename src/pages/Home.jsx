import Taskbar from "../components/Taskbar"

export default function Home() {
    const handleDownload = () => {
        // Use the correct path to the file in the public folder
        const cvUrl = "/AyazMirzaResume.pdf";
    
        // Create a temporary anchor element
        const link = document.createElement("a");
        link.href = cvUrl;
        link.download = "Ayaz_Resume.pdf";
    
        // Append to body, click, and remove
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };
    return <>
        <div className='page'>
            <div>
                <header>
                    <h1 className='header text-gray-500 font-nothing' style={{ fontSize: '1.25rem' }}>Hi <span>👋</span> its me</h1>
                    <p> <span className='text-white font-nothing' style={{ fontSize: '2rem' }}>AYAZ</span>
                        <span className='text-gray-500 font-nothing' style={{ fontSize: '1rem' }}>&nbsp;&nbsp;&nbsp;&nbsp; / &nbsp;&nbsp;&nbsp;&nbsp;@ayazmirza54</span></p>
                </header>
                <div className='intro' style={{ fontSize: '1.08rem' }}>
                    <p className='text-white'>I’m a Senior Consultant at Wipro with 5 years of experience in the telecom sector, currently supporting a major Indonesian telecom provider. I build efficient data processing systems using Ab Initio ETL tool, automate tasks using shell and Python scripts, and manage servers with automation tools like Ansible. Additionally, I have a strong background in web development using ReactJS and ExpressJS. I regularly use AI tools such as Gemini, Claude, and ChatGPT to simplify workflows. My goal is always to deliver simple, reliable, and practical solutions.
                    </p>
                    <div className="button-row">
                        <button className="modern-btn">
                            <span className="btn-svg">
                                {/* Saved items SVG */}
                                <svg height="1em" width="1em" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <title>saved items</title>
                                    <g fill="#737373">
                                        <path d="M13.25 16H4.75C3.2334 16 2 14.7666 2 13.25V4.75C2 3.2334 3.2334 2 4.75 2H13.25C14.7666 2 16 3.2334 16 4.75V13.25C16 14.7666 14.7666 16 13.25 16Z" fill="#737373" opacity="0.4"></path>
                                        <path d="M11.75 11C11.5942 11 11.4395 10.9517 11.3091 10.8564L9 9.1772L6.6909 10.8564C6.4638 11.0229 6.1616 11.0468 5.9097 10.9184C5.6582 10.7905 5.5 10.5322 5.5 10.2499V3.24989C5.5 2.28509 6.2852 1.49989 7.25 1.49989H10.75C11.7148 1.49989 12.5 2.28509 12.5 3.24989V10.2499C12.5 10.5321 12.3418 10.7904 12.0903 10.9184C11.9829 10.9731 11.8662 11 11.75 11Z" fill="#737373"></path>
                                    </g>
                                </svg>
                            </span>
                            Available for Hire
                        </button>
                        <span className="or-text">OR</span>
                        <button className="modern-btn">
                            <span className="btn-icon" role="img" aria-label="email">📧</span>
                            Email Me
                        </button>
                    </div>
                    <div className="social-row">
                        <a
                            className="modern-btn"
                            href="https://github.com/yourusername"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="GitHub"
                        >
                            {/* GitHub SVG */}
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <path fill="#737373" d="M12 2C6.48 2 2 6.58 2 12.26c0 4.48 2.87 8.28 6.84 9.63.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.36-3.37-1.36-.45-1.18-1.1-1.5-1.1-1.5-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85.004 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .26.18.57.69.48A10.01 10.01 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
                            </svg>
                            GitHub
                        </a>
                        <a
                            className="modern-btn"
                            href="https://linkedin.com/in/yourusername"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="LinkedIn"
                        >
                            {/* LinkedIn SVG */}
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <path fill="#737373" d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.29c-.97 0-1.75-.79-1.75-1.76s.78-1.76 1.75-1.76 1.75.79 1.75 1.76-.78 1.76-1.75 1.76zm13.5 10.29h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.89v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z" />
                            </svg>
                            LinkedIn
                        </a>
                        <a
                            className="modern-btn"
                            href="https://x.com/yourusername"  // Replace with your actual X (Twitter) username
                            target="_blank"
                            rel="noopener noreferrer"
                            title="X (Twitter)"
                        >
                            {/* X (Twitter) SVG */}
                            <svg height="18" width="18" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                                <g fill="#737373">
                                    <path d="M18.42,14.009L27.891,3h-2.244l-8.224,9.559L10.855,3H3.28l9.932,14.455L3.28,29h2.244l8.684-10.095,6.936,10.095h7.576l-10.301-14.991h0Zm-3.074,3.573l-1.006-1.439L6.333,4.69h3.447l6.462,9.243,1.006,1.439,8.4,12.015h-3.447l-6.854-9.804h0Z"></path>
                                </g>
                            </svg>
                            X (Twitter)
                        </a>
                        <a
                            className="modern-btn"
                            href="/resume.pdf"  // Place your resume.pdf in the public folder
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Download Resume" 
                            onClick={handleDownload}
                        >
                            {/* Download SVG */}
                            <svg height="1em" width="1em" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg"><g fill="#737373"><path d="m15.487,5.427l-3.915-3.915c-.3278-.3279-.7724-.512-1.236-.512h-5.586c-1.5188,0-2.75,1.2312-2.75,2.75v10.5c0,1.5188,1.2312,2.75,2.75,2.75h8.5c1.5188,0,2.75-1.2312,2.75-2.75v-7.5845c0-.4646-.1845-.9102-.513-1.2385Zm-8.487,7.823c0,.4141-.3359.75-.75.75s-.75-.3359-.75-.75v-2.75c0-.4141.3359-.75.75-.75s.75.3359.75.75v2.75Zm2.75,0c0,.4141-.3359.75-.75.75s-.75-.3359-.75-.75v-5.25c0-.4141.3359-.75.75-.75s.75.3359.75.75v5.25Zm2.75,0c0,.4141-.3359.75-.75.75s-.75-.3359-.75-.75v-1.5c0-.4141.3359-.75.75-.75s.75.3359.75.75v1.5Zm1.933-6.75h-2.932c-.55,0-1-.45-1-1v-2.9209h-.001c.009-.0042.004-.001.013-.0051l3.922,3.9211s-.001.0029-.002.0049Z" fill="#737373" stroke-width="0"></path></g></svg>
                            Download Resume
                        </a>
                    </div>
                </div>
                <div className="timeline">
                    <div className="timeline-track">
                        <div className="timeline-dot active"></div>
                        <div className="timeline-dot"></div>
                        <div className="timeline-dot"></div>
                        <div
                            className="timeline-dot timeline-dot-link"
                            title="View all experience"
                            onClick={() => window.open('/full-experience', '_blank')}
                            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                            {/* Example: Info SVG */}
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="10" fill="#23272f" opacity="0.7" />
                                <path d="M12 8v4m0 4h.01" stroke="#00ffb3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </div>
                    <div className="timeline-items">
                        <div className="timeline-item">
                            <div className="timeline-icon">
                                {/* Example: Office SVG */}
                                <svg width="22" height="22" viewBox="0 0 24 24"><path fill="#737373" d="M3 21V3h18v18H3Zm2-2h14V5H5v14Zm2-2v-2h2v2H7Zm0-4v-2h2v2H7Zm0-4V7h2v2H7Zm4 8v-2h2v2h-2Zm0-4v-2h2v2h-2Zm0-4V7h2v2h-2Z" /></svg>
                            </div>
                            <div className="timeline-title">Wipro</div>
                            <div className="timeline-date">2019 - Now</div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-icon">
                                {/* Freelance SVG */}
                                <svg width="22" height="22" viewBox="0 0 24 24"><path fill="#737373" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
                            </div>
                            <div className="timeline-title">Cosmo Info Solution</div>
                            <div className="timeline-date">Apr 2019 - Oct 2019</div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-icon">
                                {/* Mentra.gg SVG */}
                                <svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#737373" opacity="0.4" /><rect x="8" y="11" width="8" height="2" fill="#737373" /></svg>
                            </div>
                            <div className="timeline-title">Graduation</div>
                            <div className="timeline-date">2015 - 2019</div>
                        </div>
                    </div>
                </div>
                <Taskbar />
            </div>
        </div><br /><br /><br /></>
}