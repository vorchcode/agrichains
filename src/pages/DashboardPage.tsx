import { useAuth } from "@/contexts/AuthContext";
import StatCard from "@/components/StatCard";
import { provinceData, monthlySubsidyData, commodityDistribution, farmerApplications, fraudAlerts, kurApplications, KURApplication } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";
import { Users, Wheat, MapPin, AlertTriangle, TrendingUp, DollarSign, FileText, CheckCircle2 } from "lucide-react";
import { predictCropRisk, RiskInput } from "@/lib/risk";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const { role } = useAuth();

  // for bank role we render a dedicated KUR receipt dashboard
  if (role === "bank") {
    // compute simple stats
    const totalApps = kurApplications.length;
    const approved = kurApplications.filter((a) => a.status === "approved").length;
    const disbursed = kurApplications.filter((a) => a.status === "disbursed").length;

    // compute risk predictions for each commodity from farmerApplications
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
      return { commodity: f.commodity, score: predictCropRisk(input).riskScore };
    });
    const avgRiskByCommodity: Record<string, number> = {};
    const countsByCommodity: Record<string, number> = {};
    predictions.forEach((p) => {
      avgRiskByCommodity[p.commodity] = (avgRiskByCommodity[p.commodity] || 0) + p.score;
      countsByCommodity[p.commodity] = (countsByCommodity[p.commodity] || 0) + 1;
    });
    Object.keys(avgRiskByCommodity).forEach((c) => {
      avgRiskByCommodity[c] = Math.round(avgRiskByCommodity[c] / countsByCommodity[c]);
    });

    return (
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">
            Dashboard Bank
          </h1>
          <p className="text-sm text-muted-foreground">
            Hasil penerimaan KUR dan status pengajuan
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <StatCard
            title="Total Aplikasi"
            value={totalApps}
            icon={<FileText className="w-5 h-5" />}
            variant="primary"
          />
          <StatCard
            title="Disetujui"
            value={approved}
            icon={<CheckCircle2 className="w-5 h-5" />}
            variant="success"
          />
          <StatCard
            title="Dana Cair"
            value={disbursed}
            icon={<DollarSign className="w-5 h-5" />}
            variant="accent"
          />
        </motion.div>

        {/* commodity risk summary */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-xl p-4 shadow-card"
        >
          <h3 className="text-sm font-semibold text-foreground mb-3">Risiko Rata-rata per Komoditas</h3>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="py-1 px-2 text-left">Komoditas</th>
                <th className="py-1 px-2 text-right">Skor Risiko</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(avgRiskByCommodity).map(([c, score]) => (
                <tr key={c} className="border-t">
                  <td className="py-1 px-2">{c}</td>
                  <td className="py-1 px-2 text-right">{score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-xl p-5 shadow-card overflow-x-auto"
        >
          <h3 className="text-sm font-semibold text-foreground mb-4">Detail Aplikasi KUR</h3>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-medium text-muted-foreground">ID</th>
                <th className="text-left py-2 px-3 font-medium text-muted-foreground">Nama Petani</th>
                <th className="text-left py-2 px-3 font-medium text-muted-foreground">Alamat</th>
                <th className="text-left py-2 px-3 font-medium text-muted-foreground">Komoditas</th>
                <th className="text-right py-2 px-3 font-medium text-muted-foreground">Jumlah Pinjaman</th>
                <th className="text-left py-2 px-3 font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {kurApplications.map((app) => (
                <tr key={app.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                  <td className="py-2.5 px-3 font-mono">{app.id}</td>
                  <td className="py-2.5 px-3 font-medium">{app.farmerName}</td>
                  <td className="py-2.5 px-3 text-xs">
                    {farmerApplications.find((f) => f.id === app.farmerId)?.address || "-"}
                  </td>
                  <td className="py-2.5 px-3">{app.komoditas}</td>
                  <td className="py-2.5 px-3 text-right">Rp {app.jumlahPinjaman.toLocaleString("id-ID")}</td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                      app.status === "approved"
                        ? "bg-success/10 text-success"
                        : app.status === "rejected"
                        ? "bg-destructive/10 text-destructive"
                        : app.status === "disbursed"
                        ? "bg-primary/10 text-primary"
                        : "bg-warning/10 text-warning"
                    }`}>{
                      app.status === "submitted" ? "Menunggu" : app.status === "disbursed" ? "Dana Cair" : app.status === "approved" ? "Disetujui" : "Ditolak"
                    }</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    );
  }

  const totalFarmers = provinceData.reduce((s, p) => s + p.farmers, 0);
  const totalSubsidy = provinceData.reduce((s, p) => s + p.subsidyTotal, 0);
  const approvedCount = farmerApplications.filter((f) => f.status === "approved").length;
  const pendingCount = farmerApplications.filter((f) => f.status === "pending").length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          {role === "petani" ? "Status pengajuan subsidi Anda" : "Monitoring sistem subsidi pertanian nasional"}
        </p>
      </div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatCard
          title="Total Petani"
          value={totalFarmers.toLocaleString("id-ID")}
          icon={<Users className="w-5 h-5" />}
          trend={{ value: 12, label: "bulan ini" }}
          variant="primary"
        />
        <StatCard
          title="Total Subsidi"
          value={`Rp ${(totalSubsidy / 1e9).toFixed(1)}M`}
          icon={<DollarSign className="w-5 h-5" />}
          trend={{ value: 8.5, label: "vs bulan lalu" }}
          variant="accent"
        />
        <StatCard
          title="Disetujui"
          value={approvedCount}
          subtitle={`${pendingCount} menunggu review`}
          icon={<Wheat className="w-5 h-5" />}
          variant="success"
        />
        <StatCard
          title="Alert Fraud"
          value={fraudAlerts.length}
          subtitle="2 kritis perlu tindakan"
          icon={<AlertTriangle className="w-5 h-5" />}
          variant="default"
        />
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Subsidy distribution chart */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-card rounded-xl p-5 shadow-card"
        >
          <h3 className="text-sm font-semibold text-foreground mb-4">Distribusi Subsidi Bulanan (Juta Rp)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlySubsidyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 88%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Area type="monotone" dataKey="pupuk" stackId="1" fill="hsl(210, 80%, 25%)" stroke="hsl(210, 80%, 25%)" fillOpacity={0.8} />
              <Area type="monotone" dataKey="benih" stackId="1" fill="hsl(42, 90%, 55%)" stroke="hsl(42, 90%, 55%)" fillOpacity={0.8} />
              <Area type="monotone" dataKey="irigasi" stackId="1" fill="hsl(152, 60%, 42%)" stroke="hsl(152, 60%, 42%)" fillOpacity={0.8} />
              <Area type="monotone" dataKey="alat" stackId="1" fill="hsl(175, 45%, 40%)" stroke="hsl(175, 45%, 40%)" fillOpacity={0.8} />
              <Area type="monotone" dataKey="tunai" stackId="1" fill="hsl(210, 70%, 45%)" stroke="hsl(210, 70%, 45%)" fillOpacity={0.8} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Commodity pie chart */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-xl p-5 shadow-card"
        >
          <h3 className="text-sm font-semibold text-foreground mb-4">Distribusi Komoditas</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={commodityDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {commodityDistribution.map((entry, index) => (
                  <Cell key={index} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip formatter={(val: number) => `${val}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {commodityDistribution.map((c) => (
              <div key={c.name} className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <div className="w-2 h-2 rounded-full" style={{ background: c.fill }} />
                {c.name}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Province Rankings */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-card rounded-xl p-5 shadow-card"
      >
        <h3 className="text-sm font-semibold text-foreground mb-4">Peringkat Potensi Wilayah</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={provinceData.sort((a, b) => b.score - a.score).slice(0, 8)} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 88%)" />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="score" radius={[0, 6, 6, 0]} fill="hsl(210, 80%, 25%)" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Recent Applications Table */}
      {role !== "petani" && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-xl p-5 shadow-card overflow-x-auto"
        >
          <h3 className="text-sm font-semibold text-foreground mb-4">Pengajuan Terbaru</h3>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-medium text-muted-foreground">ID</th>
                <th className="text-left py-2 px-3 font-medium text-muted-foreground">Nama</th>
                <th className="text-left py-2 px-3 font-medium text-muted-foreground">Provinsi</th>
                <th className="text-left py-2 px-3 font-medium text-muted-foreground">Komoditas</th>
                <th className="text-left py-2 px-3 font-medium text-muted-foreground">Skor</th>
                <th className="text-left py-2 px-3 font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {farmerApplications.slice(0, 6).map((f) => (
                <tr key={f.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                  <td className="py-2.5 px-3 font-mono">{f.id}</td>
                  <td className="py-2.5 px-3 font-medium">{f.name}</td>
                  <td className="py-2.5 px-3">{f.province}</td>
                  <td className="py-2.5 px-3">{f.commodity}</td>
                  <td className="py-2.5 px-3">
                    <span className={`font-semibold ${f.eligibilityScore >= 75 ? "text-success" : f.eligibilityScore >= 50 ? "text-warning" : "text-destructive"}`}>
                      {f.eligibilityScore}
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <StatusBadge status={f.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    approved: "bg-success/10 text-success",
    pending: "bg-warning/10 text-warning",
    rejected: "bg-destructive/10 text-destructive",
    review: "bg-info/10 text-info",
  };
  const labels: Record<string, string> = {
    approved: "Disetujui",
    pending: "Menunggu",
    rejected: "Ditolak",
    review: "Review",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${styles[status] || ""}`}>
      {labels[status] || status}
    </span>
  );
}
