'use client';

import {
	FaRoad,
	FaMapMarkedAlt,
	FaDraftingCompass,
	FaProjectDiagram,
} from 'react-icons/fa';

import { ServicesStyle } from './ServicesStyle';

const services = [
	{
		no: '01',
		icon: <FaDraftingCompass />,
		title: 'Civil Engineering Consultancy',
		description:
			'Expert advisory and engineering design services covering roads, drainage systems, bridges, buildings, feasibility studies, structural analysis, environmental assessments, cost estimation, materials specification, and regulatory compliance.',
	},
	{
		no: '02',
		icon: <FaRoad />,
		title: 'Urban & Transportation Planning',
		description:
			'Planning sustainable urban environments through land-use optimization, zoning, transportation planning, traffic impact analysis, congestion reduction, and smart mobility solutions.',
	},
	{
		no: '03',
		icon: <FaMapMarkedAlt />,
		title: 'Surveying Services',
		description:
			'Professional land surveying, geodetic surveys, topographical mapping, construction staking, and precision measurements using modern surveying technologies.',
	},
	{
		no: '04',
		icon: <FaProjectDiagram />,
		title: 'Project Management',
		description:
			'Complete project delivery from planning and budgeting to procurement, scheduling, quality assurance, risk management, stakeholder coordination, and successful completion.',
	},
];

export default function Services() {
	return (
		<ServicesStyle id="services">
			<div className="background_grid" />

			<div className="container">
				<span className="section_tag">OUR SERVICES</span>

				<h2>Engineering Solutions That Build The Future</h2>

				<p className="intro">
					Mascourt Builders Limited provides integrated engineering,
					consultancy, surveying, planning and project management services that
					deliver safe, innovative and sustainable infrastructure.
				</p>

				<div className="services">
					{services.map((service) => (
						<div className="service_card" key={service.no}>
							<div className="number">{service.no}</div>

							<div className="icon">{service.icon}</div>

							<div className="content">
								<h3>{service.title}</h3>

								<p>{service.description}</p>
							</div>
						</div>
					))}
				</div>

				<div className="bottom_text">
					Excellence • Innovation • Sustainability
				</div>
			</div>
		</ServicesStyle>
	);
}
