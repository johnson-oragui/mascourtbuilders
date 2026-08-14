export interface IProject {
	id: number;
	title: string;
	location: string;
	client: string;
	status: string;
	image: string;
	contractor?: string;
	subContractor?: string;
	duration?: string;
}
