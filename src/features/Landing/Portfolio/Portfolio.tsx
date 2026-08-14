'use client';

import Link from 'next/link';
import { PortfolioStyle } from './PortfolioStyle';
import { projectsData } from './data';
import Image from 'next/image';

const Portfolio = () => {
	return (
		<PortfolioStyle id="projects">
			<div className="container">
				<header className="portfolio-header">
					<h2 className="section-title">Our Featured Projects</h2>
					<p className="section-subtitle">
						Delivering excellence across civil engineering, surveying, and urban
						development.
					</p>
				</header>

				<div className="projects-grid">
					{projectsData.map((project) => (
						<Link
							key={project.id}
							href={`/projects?q=${project.id}`}
							className="project-card"
						>
							<div className="card-image-wrapper">
								<Image
									src={project.image}
									alt={project.title}
									className="card-image"
									width={400}
									height={200}
								/>
								<span className="status-badge">{project.status}</span>
							</div>

							<div className="card-content">
								<h3 className="project-title">{project.title}</h3>

								<div className="meta-list">
									<p className="meta-item">
										<span>Location:</span> {project.location}
									</p>
									<p className="meta-item">
										<span>Client:</span> {project.client}
									</p>
									{project.contractor && (
										<p className="meta-item">
											<span>Contractor:</span> {project.contractor}
										</p>
									)}
									{project.duration && (
										<p className="meta-item">
											<span>Duration:</span> {project.duration}
										</p>
									)}
								</div>

								<div className="view-details">
									<span>View Project Details</span>
									<span className="arrow">→</span>
								</div>
							</div>
						</Link>
					))}
				</div>
			</div>
		</PortfolioStyle>
	);
};

export default Portfolio;
