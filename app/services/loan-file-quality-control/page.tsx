import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Loan File Quality Control Services", "description": "The work includes comprehensive quality control audits of loan files, identification of missing or incomplete documents.", "alternates": {"canonical": "https://homeloanprocessors.com/services/loan-file-quality-control"}, "openGraph": {"images": ["https://homeloanprocessors.com/service-photos/loan-file-quality-control.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="loan-file-quality-control")!; return <Landing s={s}/>}
