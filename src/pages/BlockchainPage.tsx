import { blockchainRecords } from "@/data/mockData";
import { motion } from "framer-motion";
import { Link2, ExternalLink, Shield } from "lucide-react";

export default function BlockchainPage() {
  const totalAmount = blockchainRecords.reduce((s, r) => s + r.amount, 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">Blockchain Audit Trail</h1>
        <p className="text-sm text-muted-foreground">Smart contract — Transparansi distribusi subsidi (Read-Only Public Audit)</p>
      </div>

      {/* Chain Stats */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="gradient-hero rounded-xl p-5 text-primary-foreground">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-6 h-6" />
          <h3 className="font-semibold">Smart Contract — Ethereum Testnet</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="bg-primary-foreground/10 rounded-lg p-3">
            <p className="opacity-70">Total Transaksi</p>
            <p className="font-bold text-lg">{blockchainRecords.length}</p>
          </div>
          <div className="bg-primary-foreground/10 rounded-lg p-3">
            <p className="opacity-70">Total Disalurkan</p>
            <p className="font-bold text-lg">Rp {(totalAmount / 1e6).toFixed(1)}Jt</p>
          </div>
          <div className="bg-primary-foreground/10 rounded-lg p-3">
            <p className="opacity-70">Double Claim</p>
            <p className="font-bold text-lg text-success">0</p>
          </div>
          <div className="bg-primary-foreground/10 rounded-lg p-3">
            <p className="opacity-70">Contract</p>
            <p className="font-bold">0x3f8a...d2c1</p>
          </div>
        </div>
      </motion.div>

      {/* Blockchain Records */}
      <div className="space-y-3">
        {blockchainRecords.map((record, i) => (
          <motion.div
            key={record.txHash}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card rounded-xl p-4 shadow-card border-l-4 border-primary"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex items-center gap-2">
                <Link2 className="w-4 h-4 text-primary flex-shrink-0" />
                <code className="text-xs font-mono text-primary">{record.txHash}</code>
              </div>
              <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div>
                  <p className="text-muted-foreground">Penerima</p>
                  <p className="font-semibold text-foreground">{record.farmer}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Jenis Subsidi</p>
                  <p className="font-semibold text-foreground">{record.subsidyType}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Nominal</p>
                  <p className="font-semibold text-foreground">Rp {record.amount.toLocaleString("id-ID")}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Block #{record.block}</p>
                  <p className="font-semibold text-foreground">{record.timestamp}</p>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${record.status === "confirmed" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>
                {record.status === "confirmed" ? "✓ Confirmed" : "⏳ Pending"}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
