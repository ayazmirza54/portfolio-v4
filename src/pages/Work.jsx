import { FaRegCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Work() {
    return (
       <> <div id="work-experience" className="portfolio-container" style={{ maxWidth: 900, margin: "0 auto", padding: "2.5rem 1rem 4rem 1rem" }}>
            <div className="text-2xl md:text-4xl font-extrabold capitalize mb-8 font-nothing" style={{ fontSize: '2.1rem' }}>
                <h1>Work Experience</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* First Job Card */}
                <div className="modern-project-card">
                    <div className="modern-project-content" style={{ padding: "1.5rem 1.2rem 1.2rem 1.2rem" }}>
                        <div className="flex justify-between items-start mb-3">
                            <h1 className="text-xl md:text-2xl font-bold font-nothing" style={{ fontSize: '1.3rem' }}>Senior Consultant</h1>
                            <span className="pill font-nothing" style={{ background: "#022c22", color: "#00ffb3", fontSize: '0.95rem' }}>Current</span>
                        </div>
                        <h4 className="modern-project-title mb-2 font-nothing" style={{ color: "#fff", fontSize: '1.1rem' }}>Wipro Limited</h4>
                        <div className="flex items-center gap-4 mb-4 text-sm text-white" style={{ fontSize: '0.98rem' }}>
                            <div className="flex items-center gap-1">
                                <FaRegCalendarAlt size={16} color="#00ffb3" />
                                <span>Nov 2019 - Present</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <FaMapMarkerAlt size={16} color="#00ffb3" />
                                <span>Greater Noida, India</span>
                            </div>
                        </div>
                        <div className="space-y-2 modern-project-desc" style={{ color: "#b3b3b3", fontSize: '0.98rem' }}>
                            <p>- I have worked on Ab Initio ETL tool as a tool to process client side information and provide valuable insights regarding the data</p>
                            <p>- My other responsibilities involved interacting with client and providing insights on data.</p>
                            <p>- Extensive experience in designing and parameterizing graphs, scheduling jobs through Control Centre, and proficiently scripting Unix shell commands for ETL optimization.</p>
                            <p>- Designing Ab Initio graphs to transform, cleanse, and enrich data based on business requirements.</p>
                            <p>- Monitoring ETL job execution and addressing any issues promptly to minimize data processing delays.</p>
                            <p>- Created shell scripts to automate monitoring of critical server metrics. Automated monitoring of continuous jobs through shell scripts. Leveraged tools like Grafana, Control Center, Queryit, and SQLExplorer for operational efficiency and streamlined processes.</p>
                            <p>- Appointed as L2, providing guidance and technical assistance to L1 teammates within the operations team</p>
                        </div>
                    </div>
                </div>
                {/* Second Job Card */}
                <div className="modern-project-card">
                    <div className="modern-project-content" style={{ padding: "1.5rem 1.2rem 1.2rem 1.2rem" }}>
                        <div className="flex justify-between items-start mb-3">
                            <h1 className="text-xl md:text-2xl font-bold font-nothing" style={{ fontSize: '1.3rem' }}>Frontend Web Developer</h1>
                            <span className="pill font-nothing" style={{ background: "#23272f", color: "#fff", fontSize: '0.95rem' }}>Completed</span>
                        </div>
                        <h4 className="modern-project-title mb-2 font-nothing" style={{ color: "#fff", fontSize: '1.1rem' }}>Cosmo Infosolutions Pvt Ltd</h4>
                        <div className="flex items-center gap-4 mb-4 text-sm text-white" style={{ fontSize: '0.98rem' }}>
                            <div className="flex items-center gap-1">
                                <FaRegCalendarAlt size={16} color="#00ffb3" />
                                <span>June 2019 - Oct 2019</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <FaMapMarkerAlt size={16} color="#00ffb3" />
                                <span>Lucknow, India</span>
                            </div>
                        </div>
                        <div className="space-y-2 modern-project-desc" style={{ color: "#b3b3b3", fontSize: '0.98rem' }}>
                            <p>- Front-end developer skilled in HTML, CSS, JavaScript, and ReactJS for building reliable, user-friendly websites and applications.</p>
                            <p>- Experienced in designing landing pages that capture attention and encourage users to explore further.</p>
                            <p>- Focuses on layouts that are visually appealing, easy to navigate, and optimized for a smooth user experience.</p>
                            <p>- Designs responsive pages that look and work well on both desktop and mobile devices.</p>
                            <p>- Pays close attention to layout, color, and typography to create a balanced and polished appearance.</p>
                            <p>- Aims to create a seamless and enjoyable experience for every user.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div><br /><br /><br /></>
    );
}