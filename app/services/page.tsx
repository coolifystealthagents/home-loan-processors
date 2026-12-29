import ServiceOverview from './ServiceOverview';

export const metadata={title:'Services',description:"Bring the queue that slows your team down. We help keep source documents, next steps, and unresolved questions connected, with lending decisions firmly in your hands.",alternates:{canonical:'/services'}};

export default function ServicesPage() {
  return (
    <>

      <main data-typography-page="services">

        <ServiceOverview />
      </main>

    </>
  );
}
