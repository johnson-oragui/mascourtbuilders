"use client";

import Link from "next/link";
import { ProjectsStyle } from "./ProjectsStyle";
import Image from "next/image";
import { projectsDetailMap } from "./data";

const Projects = ({ query }: { query: string }) => {
	const project = projectsDetailMap[query];

	if (!project) return null;

	return (
		<ProjectsStyle>
			<div className="container">
				<nav className="breadcrumb">
					<Link
						href="/#projects"
						className="back-link"
					>
						← Back to All Projects
					</Link>
				</nav>

				<header className="project-header">
					<span className="status-badge">{project.status}</span>
					<h1 className="project-title">{project.title}</h1>
					<p className="project-location">📍 {project.location}</p>
				</header>

				<div className="project-grid">
					<main className="main-content">
						<div className="featured-image-wrapper">
							<Image
								src={project.mainImage}
								alt={project.title}
								className="featured-image"
								width={500}
								height={400}
							/>
						</div>

						<section className="info-block">
							<h2>Project Overview</h2>
							<p>{project.overview}</p>
						</section>

						<section className="info-block">
							<h2>Scope of Work</h2>
							<ul>
								{project.scopeOfWork.map((item, index) => (
									<li key={index}>{item}</li>
								))}
							</ul>
						</section>

						<section className="info-block">
							<h2>Key Highlights & Outcomes</h2>
							<ul>
								{project.keyHighlights.map((item, index) => (
									<li key={index}>{item}</li>
								))}
							</ul>
						</section>

						<section className="info-block gallery-section">
							<h2>Project Gallery</h2>
							<div className="gallery-grid">
								<div className="gallery-item">
									<Image
										width={500}
										height={400}
										src={project.mainImage}
										alt={`${project.title} main`}
									/>
								</div>
								{project.galleryImages.map((img, index) => (
									<div
										key={index}
										className="gallery-item"
									>
										<Image
											width={500}
											height={400}
											src={img}
											alt={`${project.title} gallery ${index + 1}`}
										/>
									</div>
								))}
							</div>
						</section>
					</main>

					<aside className="sidebar">
						<div className="spec-card">
							<h3>Project Metadata</h3>

							<div className="spec-item">
								<span className="spec-label">Client</span>
								<span className="spec-value">{project.client}</span>
							</div>

							<div className="spec-item">
								<span className="spec-label">Location</span>
								<span className="spec-value">{project.location}</span>
							</div>

							{project.contractor && (
								<div className="spec-item">
									<span className="spec-label">Main Contractor</span>
									<span className="spec-value">{project.contractor}</span>
								</div>
							)}

							{project.subContractor && (
								<div className="spec-item">
									<span className="spec-label">Sub-Contractor</span>
									<span className="spec-value">{project.subContractor}</span>
								</div>
							)}

							{project.duration && (
								<div className="spec-item">
									<span className="spec-label">Duration</span>
									<span className="spec-value">{project.duration}</span>
								</div>
							)}

							<div className="spec-item">
								<span className="spec-label">Status</span>
								<span className="spec-value highlight">{project.status}</span>
							</div>

							<div className="cta-box">
								<p>Have a similar civil engineering or development project?</p>
								<Link
									href="/contact"
									className="contact-btn"
								>
									Consult With Us
								</Link>
							</div>
						</div>
					</aside>
				</div>
			</div>
		</ProjectsStyle>
	);
};

export default Projects;
