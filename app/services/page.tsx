import {Catalog} from './ServiceCollection';
import {ServicesExperience} from '../refresh-experience.directory';

export const metadata={title:'Services',description:"Bring the queue that slows your team down. We help keep source documents, next steps, and unresolved questions connected, with lending decisions firmly in your hands.",alternates:{canonical:'/services'}};
export default function Page(){return <><main id="main-content"><ServicesExperience/><></></main></>}
