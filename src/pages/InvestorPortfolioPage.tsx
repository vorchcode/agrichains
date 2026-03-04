import { motion } from "framer-motion";
import { fundingProposals } from "@/data/mockData";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, DollarSign, Target, CheckCircle2 } from "lucide-react";

export default function InvestorPortfolioPage() {
  const fundedProposals = fundingProposals.filter((p) => p.status === "Didanai");
  
  const stats = {
    totalInvested: fundedProposals.reduce((sum, p) => sum + p.totalFundRequested, 0),
    projectedReturn: fundedProposals.reduce(
      (sum, p) => sum + (p.projectedProfit * p.revenueSharePercent) / 100,
      0
    ),
    avgROI:
      fundedProposals.length > 0
        ? (
            fundedProposals.reduce(
              (sum, p) =>
                sum +
                ((p.projectedProfit * p.revenueSharePercent) / 100 / p.totalFundRequested) *
                  100,
              0
            ) / fundedProposals.length
          ).toFixed(1)
        : "0",
    portfolioCount: fundedProposals.length,
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          Portofolio Investasi
        </h1>
        <p className="text-sm text-muted-foreground">
          Monitor investasi Anda di berbagai proyek pertanian
        </p>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
      >
        <Card className="p-4">
          <p className="text-xs text-muted-foreground mb-1">Total Investasi</p>
          <p className="text-2xl font-bold text-accent">
            {(stats.totalInvested / 1e9).toFixed(1)}M
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground mb-1">Return Proyeksi</p>
          <p className="text-2xl font-bold text-success">
            {(stats.projectedReturn / 1e9).toFixed(1)}M
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground mb-1">Rata-rata ROI</p>
          <p className="text-2xl font-bold text-primary">{stats.avgROI}%</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground mb-1">Proyek Aktif</p>
          <p className="text-2xl font-bold text-primary">{stats.portfolioCount}</p>
        </Card>
      </motion.div>

      {/* Portfolio */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-3"
      >
        {fundedProposals.length === 0 ? (
          <Card className="p-6 text-center">
            <Target className="w-8 h-8 mx-auto text-muted-foreground/50 mb-2" />
            <p className="text-sm text-muted-foreground">Anda belum berinvestasi di proyek apapun</p>
          </Card>
        ) : (
          fundedProposals.map((proposal) => {
            const investorReturn =
              (proposal.projectedProfit * proposal.revenueSharePercent) / 100;
            const roi = (investorReturn / proposal.totalFundRequested) * 100;
            return (
              <Card
                key={proposal.id}
                className="p-4 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {proposal.projectName}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {proposal.commodity} • {proposal.areaHa} Ha • {proposal.location.label}
                    </p>
                  </div>
                  <Badge variant="default" className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Didanai
                  </Badge>
                </div>

                <div className="grid grid-cols-5 gap-2 text-xs">
                  <div className="p-2 bg-muted/50 rounded">
                    <p className="text-muted-foreground">Investasi</p>
                    <p className="font-semibold">
                      Rp {(proposal.totalFundRequested / 1e6).toFixed(0)}M
                    </p>
                  </div>
                  <div className="p-2 bg-muted/50 rounded">
                    <p className="text-muted-foreground">Est. Hasil</p>
                    <p className="font-semibold">
                      {proposal.estimatedYieldKg.toLocaleString()} kg
                    </p>
                  </div>
                  <div className="p-2 bg-muted/50 rounded">
                    <p className="text-muted-foreground">Profit Total</p>
                    <p className="font-semibold text-accent">
                      Rp {(proposal.projectedProfit / 1e6).toFixed(0)}M
                    </p>
                  </div>
                  <div className="p-2 bg-accent/20 rounded border border-accent/50">
                    <p className="text-muted-foreground">Share (Investor)</p>
                    <p className="font-semibold text-accent">
                      {proposal.revenueSharePercent}%
                    </p>
                  </div>
                  <div className="p-2 bg-success/20 rounded border border-success/50">
                    <p className="text-muted-foreground">ROI</p>
                    <p className="font-semibold text-success">{roi.toFixed(1)}%</p>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </motion.div>

      {/* Return Projection */}
      {fundedProposals.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-4 bg-gradient-to-r from-success/10 to-accent/10">
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Ringkasan Return
            </h3>
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div>
                <p className="text-muted-foreground text-xs">Total Dana Diinvestasikan</p>
                <p className="text-lg font-bold text-foreground">
                  Rp {(stats.totalInvested / 1e9).toFixed(1)}M
                </p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs">Total Profit (Investor Share)</p>
                <p className="text-lg font-bold text-success">
                  Rp {(stats.projectedReturn / 1e9).toFixed(1)}M
                </p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs">Total ROI</p>
                <p className="text-lg font-bold text-accent">
                  {((stats.projectedReturn / stats.totalInvested) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
