import { fraudAlerts } from "@/data/mockData";
import { motion } from "framer-motion";
import { AlertTriangle, ShieldAlert, Search, Ban } from "lucide-react";

const severityIcons = {
  critical: <ShieldAlert className="w-5 h-5 text-destructive" />,
  warning: <AlertTriangle className="w-5 h-5 text-warning" />,
};

const statusStyles: Record<string, string> = {
  investigating: "bg-info/10 text-info",
  flagged: "bg-warning/10 text-warning",
  blocked: "bg-destructive/10 text-destructive",
};

export default function FraudDetectionPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">Deteksi Fraud</h1>
        <p className="text-sm text-muted-foreground">Sistem deteksi otomatis anomali & duplikasi pengajuan subsidi</p>
      </div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-4 flex items-center gap-3">
          <ShieldAlert className="w-8 h-8 text-destructive" />
          <div>
            <p className="text-xs text-muted-foreground">Alert Kritis</p>
            <p className="text-2xl font-bold text-destructive font-display">{fraudAlerts.filter(a => a.severity === "critical").length}</p>
          </div>
        </div>
        <div className="bg-warning/5 border border-warning/20 rounded-xl p-4 flex items-center gap-3">
          <AlertTriangle className="w-8 h-8 text-warning" />
          <div>
            <p className="text-xs text-muted-foreground">Peringatan</p>
            <p className="text-2xl font-bold text-warning font-display">{fraudAlerts.filter(a => a.severity === "warning").length}</p>
          </div>
        </div>
        <div className="bg-success/5 border border-success/20 rounded-xl p-4 flex items-center gap-3">
          <Ban className="w-8 h-8 text-success" />
          <div>
            <p className="text-xs text-muted-foreground">Diblokir</p>
            <p className="text-2xl font-bold text-success font-display">{fraudAlerts.filter(a => a.status === "blocked").length}</p>
          </div>
        </div>
      </motion.div>

      {/* Alerts */}
      <div className="space-y-3">
        {fraudAlerts.map((alert, i) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`bg-card rounded-xl p-5 shadow-card border-l-4 ${alert.severity === "critical" ? "border-destructive" : "border-warning"}`}
          >
            <div className="flex items-start gap-3">
              {severityIcons[alert.severity as keyof typeof severityIcons]}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-sm text-foreground">{alert.type}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusStyles[alert.status]}`}>
                    {alert.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{alert.description}</p>
                <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
                  <span>📍 {alert.location}</span>
                  <span>📅 {alert.date}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
