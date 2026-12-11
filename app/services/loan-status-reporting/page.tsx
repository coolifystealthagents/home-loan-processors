import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Mortgage Loan Status Reporting", "description": "The work includes regular status reports on loan processing stages, customized reporting formats to meet client needs.", "alternates": {"canonical": "https://homeloanprocessors.com/services/loan-status-reporting"}, "openGraph": {"images": ["https://homeloanprocessors.com/service-photos/loan-status-reporting.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="loan-status-reporting")!; return <Landing s={s}/>}
