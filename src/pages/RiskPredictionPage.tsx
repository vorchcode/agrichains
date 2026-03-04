import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { farmerApplications, provinceData, climateData, commodityIdeals } from "@/data/mockData";
import { predictCropRisk, RiskInput, RiskResult } from "@/lib/risk";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CheckCircle2, AlertTriangle, TrendingUp } from "lucide-react";

export default function RiskPredictionPage() {
  const { role } = useAuth();

  // run prediction for each farmer record (the input fields should already exist in mock data)
  const predictions = farmerApplications.map((f) => {
    const input: RiskInput = {
      soilType: (f as any).soilType,
      soilPH: (f as any).soilPH,
      moisture: (f as any).moisture,
      historicalRain: (f as any).historicalRain,
      predictedTemp3m: (f as any).predictedTemp3m,
      cropType: f.commodity,
      area: f.area,
    };
    return { farmer: f, result: predictCropRisk(input) };
  });

  // province level average score
  const provinceRisk = provinceData.map((p) => {
    const matches = predictions.filter((r) => r.farmer.province === p.name);
    const avg = matches.length
      ? Math.round(matches.reduce((s, x) => s + x.result.riskScore, 0) / matches.length)
      : 0;
    return { ...p, avgRisk: avg };
  });

  // --- New: Prediksi Keberhasilan per Daerah (province x commodity)
  // compute success probability per province for commodities present in farmerApplications
  function scoreCommodityForProvince(provinceId: number, commodity: string) {
    const climate = (climateData as any)[provinceId] ?? {
      predictedRainNext3: 180,
      predictedTempNext3: 26,
    };
    const ideal = (commodityIdeals as any)[commodity];
    if (!ideal) return 50; // neutral if unknown

    // simple rule-based matching: distance from ideal ranges
    const rainMid = (ideal.rainMin + ideal.rainMax) / 2;
    const tempMid = (ideal.tempMin + ideal.tempMax) / 2;
    const rainScore = Math.max(0, 100 - Math.abs(rainMid - climate.predictedRainNext3));
    const tempScore = Math.max(0, 100 - Math.abs(tempMid - climate.predictedTempNext3) * 3);
    const combined = Math.round((rainScore * 0.6 + tempScore * 0.4) / 1);
    return combined;
  }

  const commoditiesInData = Array.from(new Set(farmerApplications.map((f) => f.commodity)));
  const provinceCommodityScores = provinceData.map((p) => {
    const scores: Record<string, number> = {};
    commoditiesInData.forEach((c) => {
      scores[c] = scoreCommodityForProvince(p.id, c);
    });
    return { id: p.id, name: p.name, scores };
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          Smart Crop Risk Prediction
        </h1>
        <p className="text-sm text-muted-foreground">
          AI model memberikan skor risiko gagal panen dan rekomendasi
        </p>
      </div>

      {role === "petani" && (
        <section className="space-y-4">
          {predictions.map(({ farmer, result }, idx) => (
            <motion.div
              key={farmer.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-card rounded-xl p-5 shadow-card"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-shrink-0">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold font-display border-4"
                    style={{
                      borderColor:
                        result.riskLevel === "Low"
                          ? "hsl(152, 60%, 42%)"
                          : result.riskLevel === "Medium"
                          ? "hsl(38, 92%, 50%)"
                          : "hsl(0, 72%, 51%)",
                      color:
                        result.riskLevel === "Low"
                          ? "hsl(152, 60%, 42%)"
                          : result.riskLevel === "Medium"
                          ? "hsl(38, 92%, 50%)"
                          : "hsl(0, 72%, 51%)",
                    }}
                  >
                    {result.riskScore}
                  </div>
                </div>
                <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <p className="text-muted-foreground">Nama</p>
                    <p className="font-semibold text-foreground">{farmer.name}</p>
                    <p className="text-muted-foreground">{farmer.nik}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Lahan & Komoditas</p>
                    <p className="font-semibold text-foreground">
                      {farmer.area} Ha — {farmer.commodity}
                    </p>
                    <p className="text-muted-foreground">{farmer.province}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Probabilitas Gagal</p>
                    <p className="font-semibold text-foreground">
                      {(result.probability * 100).toFixed(0)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Rekomendasi</p>
                    <ul className="list-disc ml-4 text-[10px]">
                      {result.recommendations.slice(0, 2).map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          
        </section>
      )}

      {(role === "bank" || role === "investor") && (
        <section>
          <Tabs defaultValue="risiko" className="w-full">
            <TabsList className="w-full grid grid-cols-2">
              <TabsTrigger value="risiko">Daftar Risiko Lahan Petani</TabsTrigger>
              <TabsTrigger value="keberhasilan" className={role !== "bank" ? "hidden" : ""}>
                Prediksi Keberhasilan Per Daerah
              </TabsTrigger>
            </TabsList>

            <TabsContent value="risiko" className="mt-3">
              <h3 className="font-semibold">Daftar Risiko Lahan Petani</h3>
              <div className="space-y-4">
                {provinceData.map((prov) => {
                  const items = predictions.filter(p => p.farmer.province === prov.name);
                  if (!items.length) return null;
                  return (
                    <div key={prov.id} className="bg-card rounded-xl p-4">
                      <h4 className="font-medium mb-2">{prov.name}</h4>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs table-fixed">
                          <colgroup>
                            <col className="w-1/4" />
                            <col className="w-1/4" />
                            <col className="w-1/8" />
                            <col className="w-1/8" />
                            <col className="w-1/4" />
                          </colgroup>
                          <thead>
                            <tr>
                              <th className="py-1 px-2 text-left">Nama</th>
                              <th className="py-1 px-2 text-left">Komoditas</th>
                              <th className="py-1 px-2 text-center">Skor</th>
                              <th className="py-1 px-2 text-center">Confidence</th>
                              <th className="py-1 px-2 text-left">Level</th>
                            </tr>
                          </thead>
                          <tbody>
                            {items.map(({ farmer, result }) => (
                              <tr key={farmer.id} className="border-t">
                                <td className="py-1 px-2">{farmer.name}</td>
                                <td className="py-1 px-2">{farmer.commodity}</td>
                                <td className="py-1 px-2 text-center">{result.riskScore}</td>
                                <td className="py-1 px-2 text-center">{(result.probability * 100).toFixed(0)}%</td>
                                <td className="py-1 px-2">{result.riskLevel}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabsContent>

            {role === "bank" && (
              <TabsContent value="keberhasilan" className="mt-3">
                <h3 className="font-semibold">Prediksi Keberhasilan Per Daerah</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
                  {provinceCommodityScores.map((p) => {
                    const provinceInfo = provinceData.find(pr => pr.id === p.id);
                    return (
                      <div key={p.id} className="bg-card rounded-lg p-4">
                        <h4 className="font-semibold text-sm">{p.name}</h4>
                        <p className="text-xs text-muted-foreground">Prakiraan cuaca: {((climateData as any)[p.id]?.predictedSeason) || "N/A"}</p>
                        <p className="text-xs text-muted-foreground">Jenis Tanah: {(provinceInfo as any)?.soilType || "N/A"}</p>
                        <div className="mt-2 text-xs">
                          {Object.entries(p.scores).map(([c, score]) => (
                            <div key={c} className="flex items-center justify-between py-1">
                              <div className="text-[13px]">{c}</div>
                              <div className="text-[13px] font-semibold">{score}%</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>
            )}
          </Tabs>
        </section>
      )}



      {role === "kementerian" && (
        <section>
          <h3 className="font-semibold">Heatmap Risiko per Provinsi</h3>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {provinceRisk.map((p) => (
              <div key={p.id} className="bg-card rounded-lg p-4">
                <h4 className="font-semibold text-sm">{p.name}</h4>
                <p className="text-xs text-muted-foreground">Avg. Risk: {p.avgRisk}%</p>
                <div className="w-full h-2 rounded bg-gray-200 mt-2">
                  <div
                    className="h-2 rounded"
                    style={{
                      width: `${p.avgRisk}%`,
                      background:
                        p.avgRisk >= 70
                          ? "hsl(0, 72%, 51%)"
                          : p.avgRisk >= 40
                          ? "hsl(38, 92%, 50%)"
                          : "hsl(152, 60%, 42%)",
                    }}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </section>
      )}
    </div>
  );
}
