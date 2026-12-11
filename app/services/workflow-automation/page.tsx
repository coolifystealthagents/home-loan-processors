import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Mortgage Loan Processor Workflow Automation", "description": "The work includes implementation of automated workflows for loan processing tasks, integration with existing mortgage processing systems.", "alternates": {"canonical": "https://homeloanprocessors.com/services/workflow-automation"}, "openGraph": {"images": ["https://homeloanprocessors.com/service-photos/workflow-automation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="workflow-automation")!; return <Landing s={s}/>}
