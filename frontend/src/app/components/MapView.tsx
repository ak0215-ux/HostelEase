import { Facility } from '../data/mockData';
import { LeafletMapWrapper } from './LeafletMapWrapper';

interface MapViewProps {
  facilities: Facility[];
  selectedFacility?: Facility;
  showRoute?: boolean;
}

export function MapView({ facilities, selectedFacility, showRoute }: MapViewProps) {
  return (
    <LeafletMapWrapper 
      facilities={facilities} 
      selectedFacility={selectedFacility} 
      showRoute={showRoute} 
    />
  );
}