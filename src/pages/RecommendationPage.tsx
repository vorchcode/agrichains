import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { provinceData, climateData, commodityIdeals } from "@/data/mockData";
import StatCard from "@/components/StatCard";
import { CloudRain, Thermometer } from "lucide-react";

function scoreCommodity(ideal: any, rain: number, temp: number, droughtRisk: string, elNinoIndex: number) {
  // Basic scoring: match rainfall and temperature to ideal ranges (0-100 each), then average
  const rainScore = Math.max(0, 100 - (Math.abs((ideal.rainMin + ideal.rainMax) / 2 - rain) / ((ideal.rainMax - ideal.rainMin) / 2 || 1)) * 50);
  const tempScore = Math.max(0, 100 - (Math.abs((ideal.tempMin + ideal.tempMax) / 2 - temp) / ((ideal.tempMax - ideal.tempMin) / 2 || 1)) * 50);

  // drought penalty
  let droughtPenalty = 0;
  if (droughtRisk === "high") droughtPenalty = 30;
  else if (droughtRisk === "medium") droughtPenalty = 10;

  // El Nino/La Nina slight influence
  const elFactor = elNinoIndex > 0.5 ? -10 : elNinoIndex < -0.5 ? 5 : 0;

  const base = (rainScore + tempScore) / 2;
  const final = Math.max(0, Math.round(base + elFactor - droughtPenalty));
  return final;
}

export default function RecommendationPage() {
  const [provinceId, setProvinceId] = useState<number>(provinceData[0].id);
  const climate = climateData[provinceId] ?? { predictedRainNext3: 120, predictedTempNext3: 25, predictedSeason: "neutral", droughtRisk: "medium", elNinoIndex: 0 };

  const recommendations = useMemo(() => {
    const items = Object.keys(commodityIdeals).map((c) => {
      const ideal = (commodityIdeals as any)[c];
      const score = scoreCommodity(ideal, climate.predictedRainNext3, climate.predictedTempNext3, climate.droughtRisk, climate.elNinoIndex);
      return { commodity: c, score };
    });
    return items.sort((a, b) => b.score - a.score).slice(0, 3);
  }, [provinceId, climate.predictedRainNext3, climate.predictedTempNext3, climate.droughtRisk, climate.elNinoIndex]);

  useEffect(() => {
    // when provinceId changes, effect updates climate via locals
  }, [provinceId]);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">Rekomendasi Komoditas (BMKG)</h1>
        <p className="text-sm text-muted-foreground">Rekomendasi berbasis data iklim prediksi 3 bulan ke depan (simulasi).</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="text-xs text-muted-foreground">Pilih Provinsi</label>
          <Select value={String(provinceId)} onValueChange={(v) => setProvinceId(Number(v))}>
            <SelectTrigger><SelectValue placeholder="Pilih provinsi" /></SelectTrigger>
            <SelectContent>
              {provinceData.map((p) => (
                <SelectItem key={p.id} value={String(p.id)}>{p.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <StatCard title="Prediksi Curah Hujan" value={`${climate.predictedRainNext3} mm/bulan`} variant="accent" icon={<CloudRain className="w-5 h-5" />} />
        </div>
        <div>
          <StatCard title="Prediksi Suhu" value={`${climate.predictedTempNext3} °C`} variant="accent" icon={<Thermometer className="w-5 h-5" />} />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl p-4">
        <h3 className="font-semibold">Rekomendasi Top 3</h3>
        <div className="mt-3 space-y-3">
          {recommendations.map((r, i) => (
            <div key={r.commodity} className="flex items-center justify-between p-3 border rounded-md">
              <div>
                <div className="font-medium">{i + 1}. {r.commodity}</div>
                <div className="text-xs text-muted-foreground">Skor kecocokan: {r.score}%</div>
              </div>
              <div className="text-sm text-muted-foreground">Estimasi produksi: —</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
