import { useState } from "react";
import { motion } from "framer-motion";
import { fundingProposals, FundingProposal } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CheckCircle2, AlertCircle, TrendingUp, FileText, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function BankKelayakanPage() {
  const { toast } = useToast();
  const [selectedProposal, setSelectedProposal] = useState<FundingProposal | null>(null);

  const calculateScore = (proposal: FundingProposal): number => {
    let score = 0;

    // Area scoring
    if (proposal.areaHa >= 2 && proposal.areaHa <= 5) score += 20;
    else if (proposal.areaHa > 1 && proposal.areaHa < 10) score += 15;
    else score += 10;

    // Profitability
    const roi =
      (proposal.projectedProfit * proposal.revenueSharePercent) /
      100 /
      proposal.totalFundRequested;
    if (roi > 0.3) score += 25;
    else if (roi > 0.15) score += 20;
    else if (roi > 0) score += 10;

    // Fund-to-yield ratio
    const fundPerKg =
      proposal.totalFundRequested / (proposal.estimatedYieldKg || 1);
    if (fundPerKg < 500) score += 20;
    else if (fundPerKg < 1000) score += 15;
    else score += 5;

    // Revenue sustainability
    if (proposal.revenueSharePercent <= 30) score += 20;
    else if (proposal.revenueSharePercent <= 50) score += 15;
    else score += 5;

    return Math.min(100, score);
  };

  const getRiskLevel = (score: number): "Rendah" | "Sedang" | "Tinggi" => {
    if (score >= 75) return "Rendah";
    if (score >= 50) return "Sedang";
    return "Tinggi";
  };

  const handleApproveProposal = (proposal: FundingProposal) => {
    const updatedProposals = fundingProposals.map((p) =>
      p.id === proposal.id ? { ...p, status: "Disetujui investor" as const } : p
    );
    Object.assign(fundingProposals, updatedProposals);
    setSelectedProposal(null);
    toast({ title: "Proposal Disetujui", description: `Proposal "${proposal.projectName}" lolos verifikasi kelayakan.` });
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">Analisis Kelayakan - Bank</h1>
        <p className="text-sm text-muted-foreground">
          Verifikasi kelayakan finansial proposal untuk didistribusikan ke investor
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* List */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-1 space-y-2 max-h-[600px] overflow-y-auto"
        >
          {fundingProposals.length === 0 ? (
            <p className="text-xs text-muted-foreground p-4">Tidak ada proposal.</p>
          ) : (
            fundingProposals.map((proposal) => {
              const score = calculateScore(proposal);
              const risk = getRiskLevel(score);
              return (
                <Card
                  key={proposal.id}
                  onClick={() => setSelectedProposal(proposal)}
                  className={`p-3 cursor-pointer transition ${
                    selectedProposal?.id === proposal.id
                      ? "ring-2 ring-accent bg-accent/10"
                      : "hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs font-semibold text-foreground truncate">
                        {proposal.projectName}
                      </h3>
                      <p className="text-[10px] text-muted-foreground">{proposal.commodity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-accent">{score}%</p>
                      <Badge
                        variant={risk === "Rendah" ? "default" : "secondary"}
                        className="text-[9px]"
                      >
                        {risk}
                      </Badge>
                    </div>
                  </div>
                </Card>
              );
            })
          )}
        </motion.div>

        {/* Detail Analysis */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-2"
        >
          {selectedProposal ? (
            <div className="space-y-4">
              {/* Main Score Card */}
              <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-bold text-foreground">
                      {selectedProposal.projectName}
                    </h2>
                    <p className="text-sm text-muted-foreground">{selectedProposal.commodity}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold text-accent">
                      {calculateScore(selectedProposal)}
                    </div>
                    <p className="text-xs text-muted-foreground">Skor Kelayakan</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Risk:</span>
                  </div>
                  <Badge
                    variant={
                      getRiskLevel(calculateScore(selectedProposal)) === "Rendah"
                        ? "default"
                        : "secondary"
                    }
                  >
                    {getRiskLevel(calculateScore(selectedProposal))}
                  </Badge>
                </div>
              </Card>

              {/* Financial Breakdown */}
              <Card className="p-4 space-y-3">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Analisis Finansial
                </h3>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between p-2 bg-muted/50 rounded">
                    <span className="text-muted-foreground">Dana Dibutuhkan</span>
                    <span className="font-semibold">
                      Rp {selectedProposal.totalFundRequested.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted/50 rounded">
                    <span className="text-muted-foreground">Est. Yield</span>
                    <span className="font-semibold">
                      {selectedProposal.estimatedYieldKg.toLocaleString()} kg
                    </span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted/50 rounded">
                    <span className="text-muted-foreground">Harga Jual Est.</span>
                    <span className="font-semibold">
                      Rp {selectedProposal.estimatedPricePerKg.toLocaleString()}/kg
                    </span>
                  </div>
                  <div className="flex justify-between p-2 bg-success/20 rounded border border-success/50">
                    <span className="text-muted-foreground font-semibold">Proyeksi Profit</span>
                    <span className="font-bold text-success-foreground">
                      Rp {selectedProposal.projectedProfit.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between p-2 bg-accent/20 rounded border border-accent/50">
                    <span className="text-muted-foreground font-semibold">ROI (Investor)</span>
                    <span className="font-bold text-accent">
                      {(
                        ((selectedProposal.projectedProfit *
                          selectedProposal.revenueSharePercent) /
                          100 /
                          selectedProposal.totalFundRequested) *
                        100
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                </div>
              </Card>

              {/* Scoring Criteria */}
              <Card className="p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">
                  Kriteria Penilaian
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">
                      1. Luas Lahan: {selectedProposal.areaHa} Ha
                    </span>
                    <span className="font-semibold">
                      {selectedProposal.areaHa >= 2 &&
                      selectedProposal.areaHa <= 5
                        ? "20"
                        : selectedProposal.areaHa > 1 &&
                            selectedProposal.areaHa < 10
                          ? "15"
                          : "10"}
                      /25
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">2. Profitabilitas</span>
                    <span className="font-semibold">
                      {((selectedProposal.projectedProfit *
                        selectedProposal.revenueSharePercent) /
                        100 /
                        selectedProposal.totalFundRequested) > 0.3
                        ? "25"
                        : ((selectedProposal.projectedProfit *
                            selectedProposal.revenueSharePercent) /
                            100 /
                            selectedProposal.totalFundRequested) > 0.15
                          ? "20"
                          : "10"}
                      /25
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">
                      3. Efisiensi Dana
                    </span>
                    <span className="font-semibold">
                      {selectedProposal.totalFundRequested /
                        (selectedProposal.estimatedYieldKg || 1) <
                      500
                        ? "20"
                        : selectedProposal.totalFundRequested /
                            (selectedProposal.estimatedYieldKg || 1) <
                          1000
                          ? "15"
                          : "5"}
                      /25
                    </span>
                  </div>
                </div>
              </Card>

              {selectedProposal.status === "Menunggu review" ? (
                <Button
                  onClick={() => handleApproveProposal(selectedProposal)}
                  className="w-full gradient-primary text-primary-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Setujui untuk Investor
                </Button>
              ) : selectedProposal.status === "Disetujui investor" ? (
                <div className="p-3 bg-success/20 rounded-lg">
                  <p className="text-xs text-success-foreground font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Proposal telah disetujui
                  </p>
                </div>
              ) : null}
            </div>
          ) : (
            <Card className="p-6 text-center h-96 flex items-center justify-center">
              <div>
                <FileText className="w-8 h-8 mx-auto text-muted-foreground/50 mb-2" />
                <p className="text-sm text-muted-foreground">Pilih proposal untuk analisis</p>
              </div>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}
