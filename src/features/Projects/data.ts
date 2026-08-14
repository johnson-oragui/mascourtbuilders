import {
	PRO1,
	PRO12,
	PRO13,
	PRO2,
	PRO22,
	PRO23,
	PRO3,
	PRO32,
	PRO33,
	PRO4,
	PRO42,
	PRO43,
} from '../../../public/path/asset-paths';
import { IProjectDetail } from './interface';

export const projectsDetailMap: Record<string, IProjectDetail> = {
	'1': {
		id: '1',
		title: 'Construction of Yaba Bus Terminal',
		location: 'Yaba, Lagos State',
		client: 'LAMATA Lagos State, Nigeria',
		status: 'Completed',
		overview:
			'The construction of the modern Yaba Bus Terminal, a major multimodal transit hub designed to streamline urban transportation, reduce commuter congestion, and improve public transit infrastructure within Lagos Metropolis.',
		scopeOfWork: [
			'Site preparation, earthworks, and subgrade stabilization.',
			'Construction of high-durability reinforced concrete terminal bays and access roads.',
			'Erection of covered passenger shelters, ticketing booths, and administrative facilities.',
			'Installation of outdoor solar lighting, drainage networks, and security perimeter fencing.',
		],
		keyHighlights: [
			'Delivered under strict safety and quality assurance guidelines.',
			'Seamless integration with local road networks and traffic management systems.',
			'Enhanced commuter capacity and passenger comfort for thousands daily.',
		],
		mainImage: PRO1,
		galleryImages: [PRO12, PRO13],
	},
	'2': {
		id: '2',
		title: 'Construction of Pedestrian Walkway',
		location: 'Mile 2 Bus Terminal Interchange',
		client: 'LAMATA Lagos State',
		contractor: 'Ebulink Engineering Ltd',
		subContractor: 'Mascourt Builders Limited',
		duration: '12 Months',
		status: 'Completed',
		overview:
			'A critical pedestrian safety infrastructure project aimed at separating foot traffic from heavy vehicular movement at the high-density Mile 2 Interchange, ensuring safe transfers across multi-modal transit corridors.',
		scopeOfWork: [
			'Structural design implementation and foundation laying for raised walkways.',
			'Installation of non-slip concrete paving and protective guardrails.',
			'Construction of pedestrian access ramps compliant with accessibility standards.',
			'Integration of overhead protective canopies and perimeter safety barriers.',
		],
		keyHighlights: [
			'Zero loss-time injuries during 12 months of active site operations.',
			'Significantly reduced pedestrian-vehicle conflict points at Mile 2.',
			'Built with weather-resistant materials for minimal long-term maintenance.',
		],
		mainImage: PRO2,
		galleryImages: [PRO22, PRO23],
	},
	'3': {
		id: '3',
		title: 'Construction of 2 Kilometers Drainage Work',
		location: 'Along Ikorodu to Ibeshe, Lagos State',
		client: 'Lagos State Ministry of Works',
		duration: '12 Months',
		status: 'Completed',
		overview:
			'A key flood-mitigation civil engineering initiative involving the construction of a 2-kilometer reinforced concrete drainage channel to prevent seasonal waterlogging and protect critical road infrastructure along the Ikorodu–Ibeshe corridor.',
		scopeOfWork: [
			'Excavation and alignment of 2,000 meters of channel path.',
			'In-situ casting of reinforced concrete box and U-channel drains.',
			'Installation of heavy-duty culvert crossings and access covers.',
			'Outfall channel construction to ensure efficient rainwater discharge into natural waterways.',
		],
		keyHighlights: [
			'Mitigated persistent seasonal flooding for surrounding communities and businesses.',
			'Extended the operational lifespan of the adjacent asphalt carriageway.',
			'Completed within the scheduled 12-month delivery timeline.',
		],
		mainImage: PRO3,
		galleryImages: [PRO32, PRO33],
	},
	'4': {
		id: '4',
		title: 'Construction of Roads at Ankpa Township',
		location: 'Ankpa Local Government Council',
		client: 'Kogi State Government',
		duration: '18 Months',
		status: 'Completed',
		overview:
			'A comprehensive urban road construction project focused on upgrading key internal routes within Ankpa Township to boost regional trade, improve connectivity, and enhance socio-economic activities.',
		scopeOfWork: [
			'Site clearance, sub-base compaction, and stone-base preparation.',
			'Application of high-grade asphaltic concrete wearing course across township streets.',
			'Construction of integrated roadside storm-water drainage channels.',
			'Road marking, installation of traffic signage, and solar-powered street lighting.',
		],
		keyHighlights: [
			'Transformed over 18 months into a robust, high-durability road network.',
			'Significantly reduced transit times and vehicle maintenance costs for residents.',
			'Enhanced local commercial connectivity between trade hubs.',
		],
		mainImage: PRO4,
		galleryImages: [PRO42, PRO43],
	},
};
