import { useState } from "react";
import { motion } from "framer-motion";
import { fundingProposals, FundingProposal } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CheckCircle2, AlertCircle, Clock, FileText, DollarSign, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function InvestorProposalsPage() {
  const { toast } = useToast();
  const [selectedProposal, setSelectedProposal] = useState<FundingProposal | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredProposals = fundingProposals.filter((p) =>
    filterStatus === "all" ? true : p.status === filterStatus
  );

  const handleFundProposal = (proposal: FundingProposal) => {
    const updatedProposals = fundingProposals.map((p) =>
      p.id === proposal.id ? { ...p, status: "Didanai" as const } : p
    );
    Object.assign(fundingProposals, updatedProposals);
    setSelectedProposal(null);
    toast({ title: "Proposal Didanai!", description: `Proposal "${proposal.projectName}" berhasil didanai oleh Anda.` });
  };

  const statusBadgeVariant: Record<string, any> = {
    Draft: "secondary",
    "Menunggu review": "default",
    "Disetujui investor": "default",
    Didanai: "default",
    Berjalan: "default",
    Selesai: "default",
  };

  const statusIcon = (status: string) => {
    switch (status) {
      case "Draft":
        return <Clock className="w-4 h-4" />;
      case "Menunggu review":
        return <AlertCircle className="w-4 h-4" />;
      case "Didanai":
        return <CheckCircle2 className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">Analisis Proposal - Investor</h1>
        <p className="text-sm text-muted-foreground">Lihat dan analisis proposal dari petani untuk investasi pertanian</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2 flex-wrap">
        {["all", "Draft", "Menunggu review", "Disetujui investor", "Didanai"].map((status) => (
          <Button
            key={status}
            variant={filterStatus === status ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterStatus(status)}
            className="text-xs"
          >
            {status === "all" ? "Semua" : status}
          </Button>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* List */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-1 space-y-2 max-h-[600px] overflow-y-auto"
        >
          {filteredProposals.length === 0 ? (
            <p className="text-xs text-muted-foreground p-4">Tidak ada proposal.</p>
          ) : (
            filteredProposals.map((proposal) => (
              <Card
                key={proposal.id}
                onClick={() => setSelectedProposal(proposal)}
                className={`p-3 cursor-pointer transition ${
                  selectedProposal?.id === proposal.id
                    ? "ring-2 ring-accent bg-accent/10"
                    : "hover:bg-muted/50"
                }`}
              >
                <div className="flex items-start gap-2">
                  {statusIcon(proposal.status)}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-semibold text-foreground truncate">{proposal.projectName}</h3>
                    <p className="text-[10px] text-muted-foreground">{proposal.commodity}</p>
                    <Badge variant="outline" className="text-[9px] mt-1">
                      {proposal.status}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))
          )}
        </motion.div>

        {/* Detail */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-2"
        >
          {selectedProposal ? (
            <Card className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-bold text-foreground">{selectedProposal.projectName}</h2>
                  <p className="text-sm text-muted-foreground">{selectedProposal.commodity}</p>
                </div>
                <Badge variant={statusBadgeVariant[selectedProposal.status]}>
                  {selectedProposal.status}
                </Badge>
              </div>

              <div className="border-t border-border pt-4 space-y-3">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Luas Lahan</p>
                    <p className="font-semibold">{selectedProposal.areaHa} Ha</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Bibit</p>
                    <p className="font-semibold">{selectedProposal.totalSeed.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Lokasi</p>
                    <p className="font-semibold text-xs flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {selectedProposal.location.label || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Periode Tanam</p>
                    <p className="font-semibold text-xs">{selectedProposal.plantingPeriod}</p>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-3">
                  <p className="text-xs font-semibold text-foreground mb-2">💰 Analisis Finansial</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Dana Dibutuhkan:</span>
                      <span className="font-semibold">Rp {selectedProposal.totalFundRequested.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Est. Hasil Panen:</span>
                      <span className="font-semibold">{selectedProposal.estimatedYieldKg.toLocaleString()} kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Harga Est. (Rp/kg):</span>
                      <span className="font-semibold">Rp {selectedProposal.estimatedPricePerKg.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-border/50">
                      <span className="text-foreground font-semibold">Proyeksi Profit:</span>
                      <span className="font-bold text-accent">Rp {selectedProposal.projectedProfit.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bagi Hasil (Investor):</span>
                      <span className="font-semibold">{selectedProposal.revenueSharePercent}%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-accent/20 to-transparent rounded-lg p-3">
                  <p className="text-xs font-semibold text-foreground mb-1">ROI Estimasi</p>
                  <p className="text-lg font-bold text-accent">
                    {((selectedProposal.projectedProfit * selectedProposal.revenueSharePercent) / 100 / selectedProposal.totalFundRequested * 100).toFixed(1)}%
                  </p>
                </div>
              </div>

              {selectedProposal.status === "Menunggu review" || selectedProposal.status === "Disetujui investor" ? (
                <Button
                  onClick={() => handleFundProposal(selectedProposal)}
                  className="w-full gradient-primary text-primary-foreground"
                >
                  <DollarSign className="w-4 h-4 mr-2" />
                  Danai Proposal
                </Button>
              ) : selectedProposal.status === "Didanai" ? (
                <div className="p-3 bg-success/20 rounded-lg">
                  <p className="text-xs text-success-foreground font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Proposal telah didanai
                  </p>
                </div>
              ) : null}
            </Card>
          ) : (
            <Card className="p-6 text-center">
              <FileText className="w-8 h-8 mx-auto text-muted-foreground/50 mb-2" />
              <p className="text-sm text-muted-foreground">Pilih proposal untuk melihat detail</p>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}
