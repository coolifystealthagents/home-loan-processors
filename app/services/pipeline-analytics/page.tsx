import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Mortgage Loan Pipeline Analytics", "description": "The work includes detailed reports on loan pipeline status and progress, identification of bottlenecks and performance trends.", "alternates": {"canonical": "https://homeloanprocessors.com/services/pipeline-analytics"}, "openGraph": {"images": ["https://homeloanprocessors.com/service-photos/pipeline-analytics.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="pipeline-analytics")!; return <Landing s={s}/>}
