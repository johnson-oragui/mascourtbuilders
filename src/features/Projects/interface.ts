export interface IProjectDetail {
	id: string;
	title: string;
	location: string;
	client: string;
	contractor?: string;
	subContractor?: string;
	duration?: string;
	status: string;
	overview: string;
	scopeOfWork: string[];
	keyHighlights: string[];
	mainImage: string;
	galleryImages: string[];
}
