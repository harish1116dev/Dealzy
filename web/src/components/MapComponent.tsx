"use client";

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet with Next.js
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom Marker for Dealzy Shop Pins
const DealzyPin = L.divIcon({
  className: 'dealzy-pin',
  html: `<div style="background-color: #FF3E00; width: 30px; height: 30px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.5); border: 2px solid white;">
    <span style="transform: rotate(45deg); color: white; font-size: 12px; font-weight: 900;">%</span>
  </div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

// "You are here" pulsing blue marker
const YouAreHerePin = L.divIcon({
  className: 'you-are-here-pin',
  html: `
    <div style="position: relative; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;">
      <div style="position: absolute; inset: 0; background: rgba(59,130,246,0.15); border-radius: 50%; animation: youAreHerePulse 2s ease-out infinite;"></div>
      <div style="position: absolute; inset: 6px; background: rgba(59,130,246,0.2); border-radius: 50%; animation: youAreHerePulse 2s ease-out infinite 0.4s;"></div>
      <div style="width: 16px; height: 16px; background: #3B82F6; border: 3px solid white; border-radius: 50; box-shadow: 0 2px 8px rgba(59,130,246,0.6); position: relative; z-index: 2; border-radius: 50%;"></div>
    </div>
  `,
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -20],
});

// Inject pulse animation CSS
if (typeof document !== 'undefined') {
  const styleId = 'you-are-here-styles';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      @keyframes youAreHerePulse {
        0% { transform: scale(0.5); opacity: 1; }
        100% { transform: scale(2.2); opacity: 0; }
      }
      .you-are-here-pin, .dealzy-pin {
        background: transparent !important;
        border: none !important;
      }
    `;
    document.head.appendChild(style);
  }
}

interface MapComponentProps {
  locations?: Array<{ id: string; lat: number; lng: number; title: string; deal?: string }>;
  center?: [number, number];
  userLocation?: { lat: number; lng: number } | null;
  selectable?: boolean;
  onLocationSelect?: (lat: number, lng: number) => void;
}

function LocationMarker({ onSelect }: { onSelect?: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      if (onSelect) {
        onSelect(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
}

function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 15, {
        duration: 1.5,
        easeLinearity: 0.25
      });
    }
  }, [center, map]);
  return null;
}

export default function MapComponent({ 
  locations = [], 
  center = [13.0827, 80.2707],
  userLocation = null,
  selectable = false,
  onLocationSelect
}: MapComponentProps) {
  
  return (
    <div className="w-full h-full min-h-[400px] z-0 relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
      <MapContainer center={center} zoom={15} scrollWheelZoom={true} style={{ height: '100%', width: '100%', filter: 'invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* User's "You are here" marker */}
        {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]} icon={YouAreHerePin} zIndexOffset={1000}>
            <Popup className="dealzy-popup">
              <div className="p-2 text-center">
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#3B82F6' }}>📍 You are here</div>
                <div style={{ fontSize: '11px', color: '#666', marginTop: '2px' }}>Your current location</div>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Shop/Deal markers */}
        {locations.map((loc) => (
          <Marker key={loc.id} position={[loc.lat, loc.lng]} icon={DealzyPin}>
            <Popup className="dealzy-popup">
              <div className="p-1">
                <h3 style={{ fontWeight: 700, color: '#1a1a1a', fontSize: '14px' }}>{loc.title}</h3>
                {loc.deal && <p style={{ color: '#FF3E00', fontSize: '12px', fontWeight: 600, marginTop: '4px', background: 'rgba(255,62,0,0.08)', padding: '2px 8px', borderRadius: '6px' }}>{loc.deal}</p>}
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}`} target="_blank" rel="noreferrer" style={{ fontSize: '11px', color: '#3B82F6', display: 'block', marginTop: '6px' }}>Get Directions →</a>
              </div>
            </Popup>
          </Marker>
        ))}

        {selectable && <LocationMarker onSelect={onLocationSelect} />}
        <MapUpdater center={center} />
      </MapContainer>
    </div>
  );
}
