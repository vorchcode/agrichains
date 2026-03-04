import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Upload, MapPin, FileText, Camera } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { fundingProposals } from "@/data/mockData";

export default function AjukanProposalPage() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    projectName: "",
    commodity: "",
    locationLabel: "",
    lat: "",
    lng: "",
    areaHa: "",
    totalSeed: "",
    plantingPeriod: "",
    harvestPeriod: "",
    totalFundRequested: "",
    fundBreakdown: "",
    estimatedYieldKg: "",
    estimatedPricePerKg: "",
    projectedProfit: "",
    revenueSharePercent: "",
    previousHarvests: "",
  });

  const handleChange = (k: string, v: any) => setForm((s) => ({ ...s, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation
    if (!form.projectName || !form.commodity || !form.totalFundRequested) {
      toast({ title: "Isi lengkap dulu", description: "Isi nama proyek, komoditas dan total dana yang dibutuhkan." });
      return;
    }

    const id = `P${Date.now()}`;
    const proposal: any = {
      id,
      projectName: form.projectName,
      commodity: form.commodity,
      location: { label: form.locationLabel, lat: form.lat ? Number(form.lat) : undefined, lng: form.lng ? Number(form.lng) : undefined },
      areaHa: Number(form.areaHa) || 0,
      totalSeed: Number(form.totalSeed) || 0,
      plantingPeriod: form.plantingPeriod,
      harvestPeriod: form.harvestPeriod,
      totalFundRequested: Number(form.totalFundRequested) || 0,
      fundBreakdown: {},
      estimatedYieldKg: Number(form.estimatedYieldKg) || 0,
      estimatedPricePerKg: Number(form.estimatedPricePerKg) || 0,
      projectedProfit: Number(form.projectedProfit) || 0,
      revenueSharePercent: Number(form.revenueSharePercent) || 0,
      previousHarvests: [],
      attachments: {},
      status: "Draft",
      createdAt: new Date().toISOString(),
    };

    // Parse simple breakdown format: "bibit:1000,pupuk:2000"
    if (form.fundBreakdown) {
      form.fundBreakdown.split(",").forEach((part) => {
        const [k, v] = part.split(":").map((s) => s && s.trim());
        if (k && v) proposal.fundBreakdown[k] = Number(v.replace(/[^0-9.-]/g, "")) || 0;
      });
    }

    // parse previous harvests like "2023:12000,2022:10000"
    if (form.previousHarvests) {
      form.previousHarvests.split(",").forEach((p) => {
        const [y, val] = p.split(":").map((s) => s && s.trim());
        if (y && val) proposal.previousHarvests.push({ year: Number(y), yieldKg: Number(val) });
      });
    }

    fundingProposals.push(proposal);

    setSubmitted(true);
    toast({ title: "Proposal Tersimpan", description: "Proposal Anda disimpan sebagai Draft." });
  };

  if (submitted) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[80vh]">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center space-y-4">
          <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto">
            <FileText className="w-10 h-10 text-primary-foreground" />
          </div>
          <h2 className="text-xl font-bold font-display text-foreground">Proposal Tersimpan</h2>
          <p className="text-sm text-muted-foreground max-w-md">Proposal Anda berhasil disimpan di status Draft. Anda dapat mengedit atau mengirim untuk review.</p>
          <Button onClick={() => setSubmitted(false)} className="gradient-primary text-primary-foreground">
            Buat Proposal Baru
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">Ajukan Proposal Pendanaan</h1>
        <p className="text-sm text-muted-foreground">Isi detail proposal untuk diajukan ke investor dan pihak terkait.</p>
      </div>

      <motion.form initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmit} className="bg-card rounded-xl p-6 shadow-card space-y-5">
        <h3 className="font-semibold text-sm text-foreground border-b border-border pb-2">Informasi Dasar</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs">Nama Proyek</Label>
            <Input value={form.projectName} onChange={(e) => handleChange("projectName", e.target.value)} placeholder="Nama proyek" required />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Komoditas</Label>
            <Input value={form.commodity} onChange={(e) => handleChange("commodity", e.target.value)} placeholder="Komoditas yang ditanam" required />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Lokasi (label)</Label>
            <Input value={form.locationLabel} onChange={(e) => handleChange("locationLabel", e.target.value)} placeholder="Desa / Koordinat" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Koordinat (lat)</Label>
            <Input value={form.lat} onChange={(e) => handleChange("lat", e.target.value)} placeholder="-6.12345" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Koordinat (lng)</Label>
            <Input value={form.lng} onChange={(e) => handleChange("lng", e.target.value)} placeholder="107.12345" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Luas Lahan (Ha)</Label>
            <Input value={form.areaHa} onChange={(e) => handleChange("areaHa", e.target.value)} placeholder="Luas dalam hektar" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Total Bibit</Label>
            <Input value={form.totalSeed} onChange={(e) => handleChange("totalSeed", e.target.value)} placeholder="Jumlah bibit" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Periode Tanam</Label>
            <Input value={form.plantingPeriod} onChange={(e) => handleChange("plantingPeriod", e.target.value)} placeholder="Contoh: Mar 2026 - Jun 2026" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Perkiraan Panen</Label>
            <Input value={form.harvestPeriod} onChange={(e) => handleChange("harvestPeriod", e.target.value)} placeholder="Contoh: Sep 2026" />
          </div>
        </div>

        <h3 className="font-semibold text-sm text-foreground border-b border-border pb-2 pt-2">Informasi Finansial</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5 sm:col-span-1">
            <Label className="text-xs">Total Dana Dibutuhkan (Rp)</Label>
            <Input value={form.totalFundRequested} onChange={(e) => handleChange("totalFundRequested", e.target.value)} placeholder="Contoh: 15000000" required />
          </div>
          <div className="space-y-1.5 sm:col-span-1">
            <Label className="text-xs">Rincian Penggunaan (format key:amount, comma-separated)</Label>
            <Input value={form.fundBreakdown} onChange={(e) => handleChange("fundBreakdown", e.target.value)} placeholder="bibit:500000,pupuk:300000, tenaga kerja:200000" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Estimasi Hasil Panen (Kg)</Label>
            <Input value={form.estimatedYieldKg} onChange={(e) => handleChange("estimatedYieldKg", e.target.value)} placeholder="Total estimasi hasil" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Estimasi Harga Jual (Rp/kg)</Label>
            <Input value={form.estimatedPricePerKg} onChange={(e) => handleChange("estimatedPricePerKg", e.target.value)} placeholder="Harga per kg" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Proyeksi Keuntungan (Rp)</Label>
            <Input value={form.projectedProfit} onChange={(e) => handleChange("projectedProfit", e.target.value)} placeholder="Perkiraan profit" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Skema Bagi Hasil (%) untuk Investor</Label>
            <Input value={form.revenueSharePercent} onChange={(e) => handleChange("revenueSharePercent", e.target.value)} placeholder="Contoh: 20" />
          </div>
        </div>

        <h3 className="font-semibold text-sm text-foreground border-b border-border pb-2 pt-2">Dokumen Pendukung</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs">Foto Lahan (opsional)</Label>
            <Input type="file" onChange={(e: any) => handleChange("photos", e.target.files)} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Dokumen Legal (opsional)</Label>
            <Input type="file" onChange={(e: any) => handleChange("documents", e.target.files)} />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label className="text-xs">Riwayat Panen Sebelumnya (format year:kg, comma-separated)</Label>
            <Input value={form.previousHarvests} onChange={(e) => handleChange("previousHarvests", e.target.value)} placeholder="2023:12000,2022:10000" />
          </div>
        </div>

        <div className="flex gap-3 mt-2">
          <Button type="submit" className="gradient-primary text-primary-foreground">Simpan Draft</Button>
          <Button type="button" onClick={() => toast({ title: "Fitur kirim belum tersedia", description: "Untuk demo, proposal disimpan sebagai Draft saja." })} variant={"ghost"}>
            Kirim untuk Review
          </Button>
        </div>
      </motion.form>
    </div>
  );
}
