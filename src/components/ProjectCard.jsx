// src/components/ProjectCard.jsx
import React from "react";

const ProjectCard = ({
  image,
  title,
  description,
  liveLink,
  githubLink,
  tags = [],
}) => (
  <div className="modern-project-card">
    <div className="modern-project-image">
      <img
        alt={title}
        loading="lazy"
        className="object-cover object-top w-full h-36 rounded-t-xl"
        src={image}
        style={{ color: "transparent" }}
      />
    </div>
    <div className="modern-project-content">
      <div className="modern-project-title">{title}</div>
      <div className="modern-project-desc">{description}</div>
      <div className="modern-project-links">
        {liveLink && (
          <a
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="modern-btn modern-btn-small"
          >
            🔗 Live
          </a>
        )}
        {githubLink && (
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="modern-btn modern-btn-small"
          >
            <span className="align-middle">🐙</span> GitHub
          </a>
        )}
      </div>
      <div className="modern-project-tags">
        {tags.map((tag) => (
          <span key={tag} className="modern-project-tag">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export default ProjectCard;