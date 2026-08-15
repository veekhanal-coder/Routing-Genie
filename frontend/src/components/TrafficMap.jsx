// The mockups show a live Google Maps traffic layer. That needs a billed
// Google Maps API key, so this demo swaps in a free OpenStreetMap embed
// centered on the same Sukhumvit / Watthana area of Bangkok. Drop a real
// <GoogleMap> component here (with VITE_GOOGLE_MAPS_API_KEY) to go live.
export default function TrafficMap({ bbox = '100.52,13.715,100.585,13.76', height = 190 }) {
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik`;
  return (
    <div className="map-wrap">
      <iframe
        className="map-frame"
        style={{ height }}
        src={src}
        title="Bangkok traffic map"
        loading="lazy"
      />
    </div>
  );
}
