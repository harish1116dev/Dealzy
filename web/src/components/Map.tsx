import dynamic from 'next/dynamic';

const MapComponent = dynamic(
  () => import('./MapComponent'),
  { ssr: false } // Crucial for Leaflet in Next.js
);

export default MapComponent;
