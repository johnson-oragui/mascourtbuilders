import { PRO1, PRO2, PRO3, PRO4 } from '../../../../public/path/asset-paths';
import { IProject } from './interface';

export const projectsData: IProject[] = [
	{
		id: 1,
		title: 'Construction of Yaba Bus Terminal',
		location: 'Yaba, Lagos State',
		client: 'LAMATA Lagos State, Nigeria',
		status: 'Completed',
		image: PRO1,
	},
	{
		id: 2,
		title: 'Construction of Pedestrian walkway',
		location: 'Mile 2 Bus Terminal Interchange',
		client: 'LAMATA Lagos State',
		contractor: 'Ebulink Engineering Ltd',
		subContractor: 'Mascourt Builders Limited',
		duration: '12 Months',
		status: 'Completed',
		image: PRO2,
	},
	{
		id: 3,
		title: 'Construction of 2 kilometers drainage work',
		location: 'Along Ikorodu to Ibeshe, Lagos State',
		client: 'Lagos State Ministry of Works',
		duration: '12 Months',
		status: 'Completed',
		image: PRO3,
	},
	{
		id: 4,
		title: 'Construction of roads at Ankpa Township',
		location: 'Ankpa Local Government Council',
		client: 'Kogi State Government',
		duration: '18 Months',
		status: 'Completed',
		image: PRO4,
	},
];
