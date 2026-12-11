import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Mortgage Loan File Error Resolution", "description": "The work includes comprehensive review of loan files to detect errors, correction and documentation of identified errors.", "alternates": {"canonical": "https://homeloanprocessors.com/services/file-error-resolution"}, "openGraph": {"images": ["https://homeloanprocessors.com/service-photos/file-error-resolution.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="file-error-resolution")!; return <Landing s={s}/>}
