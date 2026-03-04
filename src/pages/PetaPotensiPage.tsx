import { useEffect, useRef } from "react";
import L from "leaflet";
import { provinceData } from "@/data/mockData";
import { motion } from "framer-motion";
import "leaflet/dist/leaflet.css";

const potentialColors: Record<string, string> = {
  Tinggi: "#2e9e5e",
  Sedang: "#e6a817",
  Rawan: "#dc2626",
};

export default function PetaPotensiPage() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current).setView([-2.5, 118], 5);
    mapInstance.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org">OSM</a>',
    }).addTo(map);

    provinceData.forEach((p) => {
      const color = potentialColors[p.potential] || "#888";
      L.circleMarker([p.lat, p.lng], {
        radius: Math.max(8, p.score / 5),
        color,
        fillColor: color,
        fillOpacity: 0.6,
        weight: 2,
      })
        .addTo(map)
        .bindPopup(
          `<div style="font-size:12px">
            <strong>${p.name}</strong><br/>
            Potensi: <strong>${p.potential}</strong><br/>
            Skor: <strong>${p.score}</strong>/100<br/>
            Komoditas: <strong>${p.commodity}</strong><br/>
            Luas: ${p.area.toLocaleString("id-ID")} Ha<br/>
            Petani: ${p.farmers.toLocaleString("id-ID")}
          </div>`
        );
    });

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">Peta Potensi Wilayah</h1>
        <p className="text-sm text-muted-foreground">Pemetaan potensi pertanian & clustering wilayah Indonesia</p>
      </div>

      <div className="flex gap-4">
        {["Tinggi", "Sedang", "Rawan"].map((level) => (
          <div key={level} className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-full" style={{ background: potentialColors[level] }} />
            <span className="text-muted-foreground">{level}</span>
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-xl overflow-hidden shadow-card border border-border"
        style={{ height: 500 }}
      >
        <div ref={mapRef} style={{ height: "100%", width: "100%" }} />
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {provinceData.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-xl p-4 shadow-card border-l-4"
            style={{ borderLeftColor: potentialColors[p.potential] }}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-sm text-foreground">{p.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Komoditas: {p.commodity}</p>
              </div>
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                style={{
                  background: `${potentialColors[p.potential]}20`,
                  color: potentialColors[p.potential],
                }}
              >
                {p.potential}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-[10px]">
              <div className="bg-muted rounded-md p-2">
                <p className="text-muted-foreground">Skor</p>
                <p className="font-bold text-foreground text-sm">{p.score}</p>
              </div>
              <div className="bg-muted rounded-md p-2">
                <p className="text-muted-foreground">Petani</p>
                <p className="font-bold text-foreground text-sm">{(p.farmers / 1000).toFixed(0)}K</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
