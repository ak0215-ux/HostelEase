import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Facility, SRM_LOCATION } from '../data/mockData';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Leaflet with Webpack/Vite
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface LeafletMapWrapperProps {
  facilities: Facility[];
  selectedFacility?: Facility;
  showRoute?: boolean;
}

export function LeafletMapWrapper({ facilities, selectedFacility, showRoute }: LeafletMapWrapperProps) {
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const routeRef = useRef<L.Polyline | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Initialize map
    const map = L.map(containerRef.current, {
      center: [SRM_LOCATION.lat, SRM_LOCATION.lng],
      zoom: 13,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing markers
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    // Custom icon for facilities
    const getFacilityIcon = (type: Facility['type']) => {
      const colors = {
        hospital: '#ef4444',
        clinic: '#3b82f6',
        phc: '#10b981',
        ngo: '#f59e0b',
      };

      return L.divIcon({
        html: `<div style="background-color: ${colors[type]}; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>`,
        className: '',
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });
    };

    const userIcon = L.divIcon({
      html: '<div style="background-color: #0ea5e9; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.3);"></div>',
      className: '',
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    // Add user location marker
    const userMarker = L.marker([SRM_LOCATION.lat, SRM_LOCATION.lng], { icon: userIcon })
      .addTo(mapRef.current)
      .bindPopup(`
        <div style="font-size: 14px;">
          <p style="font-weight: 600; margin-bottom: 4px;">Your Location</p>
          <p style="color: #666;">SRM Kattankulathur</p>
        </div>
      `);
    markersRef.current.push(userMarker);

    // Add facility markers
    facilities.forEach((facility) => {
      const marker = L.marker([facility.lat, facility.lng], { icon: getFacilityIcon(facility.type) })
        .addTo(mapRef.current!)
        .bindPopup(`
          <div style="font-size: 14px; min-width: 200px;">
            <p style="font-weight: 600; color: #111; margin-bottom: 4px;">${facility.name}</p>
            <p style="font-size: 12px; color: #666; text-transform: capitalize; margin-bottom: 8px;">${facility.type}</p>
            <div style="font-size: 12px; margin-bottom: 4px;">
              <p style="color: #444; margin: 2px 0;">📍 ${facility.distance} km away</p>
              <p style="color: #444; margin: 2px 0;">🕒 ${facility.eta} min ETA</p>
              <p style="color: #444; margin: 2px 0;">📞 ${facility.contact}</p>
            </div>
            ${
              facility.services.length > 0
                ? `
              <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #ddd;">
                <p style="font-size: 12px; font-weight: 500; color: #111; margin-bottom: 4px;">Services:</p>
                <div style="display: flex; flex-wrap: wrap; gap: 4px;">
                  ${facility.services
                    .slice(0, 3)
                    .map(
                      (service) =>
                        `<span style="font-size: 12px; background: #dbeafe; color: #1e40af; padding: 2px 8px; border-radius: 4px;">${service}</span>`
                    )
                    .join('')}
                </div>
              </div>
            `
                : ''
            }
          </div>
        `);
      markersRef.current.push(marker);
    });

    // Add route if selected
    if (routeRef.current) {
      routeRef.current.remove();
      routeRef.current = null;
    }

    if (showRoute && selectedFacility) {
      routeRef.current = L.polyline(
        [
          [SRM_LOCATION.lat, SRM_LOCATION.lng],
          [selectedFacility.lat, selectedFacility.lng],
        ],
        {
          color: '#0ea5e9',
          weight: 4,
          opacity: 0.7,
          dashArray: '10, 10',
        }
      ).addTo(mapRef.current);

      // Fit bounds to show both points
      const bounds = L.latLngBounds([
        [SRM_LOCATION.lat, SRM_LOCATION.lng],
        [selectedFacility.lat, selectedFacility.lng],
      ]);
      mapRef.current.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [facilities, selectedFacility, showRoute]);

  return <div ref={containerRef} style={{ height: '100%', width: '100%', borderRadius: '12px' }} />;
}
