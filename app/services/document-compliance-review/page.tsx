import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Mortgage Document Compliance Review", "description": "The work includes thorough review of mortgage documents for compliance, identification and reporting of compliance gaps.", "alternates": {"canonical": "https://homeloanprocessors.com/services/document-compliance-review"}, "openGraph": {"images": ["https://homeloanprocessors.com/service-photos/document-compliance-review.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="document-compliance-review")!; return <Landing s={s}/>}
