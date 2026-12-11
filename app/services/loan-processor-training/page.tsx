import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Mortgage Loan Processor Training Materials", "description": "The work includes comprehensive training modules covering mortgage loan processing fundamentals, step-by-step guides and checklists for loan processor tasks.", "alternates": {"canonical": "https://homeloanprocessors.com/services/loan-processor-training"}, "openGraph": {"images": ["https://homeloanprocessors.com/service-photos/loan-processor-training.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="loan-processor-training")!; return <Landing s={s}/>}
