import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Mortgage Document Version Control", "description": "The work includes systematic tracking of document versions and revisions, secure storage and retrieval of all document iterations.", "alternates": {"canonical": "https://homeloanprocessors.com/services/document-version-control"}, "openGraph": {"images": ["https://homeloanprocessors.com/service-photos/document-version-control.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="document-version-control")!; return <Landing s={s}/>}
