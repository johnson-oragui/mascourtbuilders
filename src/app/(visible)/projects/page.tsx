import Projects from "@/features/Projects/Projects";
import { redirect } from "next/navigation";

export default async function ProjectsPage({
	searchParams,
}: {
	searchParams: Promise<{ q?: string }>;
}) {
	const { q } = await searchParams;
	if (!["1", "2", "3", "4", "5", "6"].includes(q ?? "")) {
		redirect("/#projects");
	}
	return <Projects query={q!} />;
}
