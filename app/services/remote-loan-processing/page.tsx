import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Remote Mortgage Loan Processing Support", "description": "The work includes remote handling of loan file indexing and updates, condition tracking and borrower follow-up.", "alternates": {"canonical": "https://homeloanprocessors.com/services/remote-loan-processing"}, "openGraph": {"images": ["https://homeloanprocessors.com/service-photos/remote-loan-processing.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="remote-loan-processing")!; return <Landing s={s}/>}
