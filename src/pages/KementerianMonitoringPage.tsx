import { useState } from "react";
import { motion } from "framer-motion";
import { farmerApplications, ongoingSubsidyPrograms, provinceData } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  Users,
  MapPin,
  TrendingUp,
} from "lucide-react";

export default function KementerianMonitoringPage() {
  const [selectedRequest, setSelectedRequest] = useState<
    typeof farmerApplications[number] | null
  >(farmerApplications[0] || null);

  const [programs, setPrograms] = useState(() => ongoingSubsidyPrograms.slice());
  const [showProgramForm, setShowProgramForm] = useState(false);
  const [programForm, setProgramForm] = useState({ name: "", description: "", deadline: "", available: true });
  const [provinceFilter, setProvinceFilter] = useState<string>("all");


  const stats = {
    total: farmerApplications.length,
    approved: farmerApplications.filter((f) => f.status === "approved").length,
    pending: farmerApplications.filter((f) => f.status === "pending").length,
    rejected: farmerApplications.filter((f) => f.status === "rejected").length,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100";
      case "approved":
        return "bg-green-100";
      case "rejected":
        return "bg-destructive/20";
      default:
        return "bg-gray-100";
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          Monitoring Subsidi - Kementerian Pertanian
        </h1>
        <p className="text-sm text-muted-foreground">
          Pantau pengajuan subsidi per provinsi dan lakukan persetujuan (ACC)
        </p>
      </div>

      {/* Create Program */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <p className="text-sm text-muted-foreground">Program subsidi aktif: {programs.length}</p>
          <div>
            <Label>Filter Provinsi</Label>
            <select className="rounded border px-2 py-1 ml-2" value={provinceFilter} onChange={(e) => setProvinceFilter(e.target.value)}>
              <option value="all">Semua Provinsi</option>
              {provinceData.map((p) => (
                <option key={p.id} value={String(p.id)}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setShowProgramForm(!showProgramForm)}>
            {showProgramForm ? "Batal" : "Buat Program Subsidi"}
          </Button>
        </div>
      </div>

      {showProgramForm && (
        <Card className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <Label>Nama Program</Label>
              <Input value={programForm.name} onChange={(e) => setProgramForm(prev => ({ ...prev, name: e.target.value }))} />
            </div>
            <div>
              <Label>Deadline</Label>
              <Input type="date" value={programForm.deadline} onChange={(e) => setProgramForm(prev => ({ ...prev, deadline: e.target.value }))} />
            </div>
            <div>
              <Label>Ketersediaan</Label>
              <select className="w-full rounded border px-2 py-1" value={programForm.available ? "1" : "0"} onChange={(e) => setProgramForm(prev => ({ ...prev, available: e.target.value === "1" }))}>
                <option value="1">Tersedia</option>
                <option value="0">Tidak tersedia</option>
              </select>
            </div>
            <div className="md:col-span-3">
              <Label>Deskripsi</Label>
              <Textarea value={programForm.description} onChange={(e) => setProgramForm(prev => ({ ...prev, description: e.target.value }))} />
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <Button onClick={() => {
              const id = `P${Date.now()}`;
              setPrograms(prev => [{ id, name: programForm.name, description: programForm.description, deadline: programForm.deadline, available: programForm.available }, ...prev]);
              setProgramForm({ name: "", description: "", deadline: "", available: true });
              setShowProgramForm(false);
            }}>Simpan Program</Button>
          </div>
        </Card>
      )}

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
      >
        <Card className="p-4 text-center">
          <p className="text-2xl font-bold text-accent">{stats.total}</p>
          <p className="text-xs text-muted-foreground mt-1">Total Pengajuan</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-2xl font-bold text-success">{stats.approved}</p>
          <p className="text-xs text-muted-foreground mt-1">ACC/Subsidi</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-2xl font-bold text-warning">{stats.pending}</p>
          <p className="text-xs text-muted-foreground mt-1">Menunggu ACC</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-2xl font-bold text-destructive">{stats.rejected}</p>
          <p className="text-xs text-muted-foreground mt-1">Ditolak</p>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* List */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1 space-y-2 max-h-[700px] overflow-y-auto"
        >
          <h3 className="text-sm font-semibold text-foreground mb-2">Daftar Pengajuan Subsidi per Provinsi</h3>
          {farmerApplications.length === 0 ? (
            <p className="text-xs text-muted-foreground p-4">Tidak ada pengajuan.</p>
          ) : (
            provinceData
              .filter((prov) => provinceFilter === "all" ? true : String(prov.id) === provinceFilter)
              .map((prov) => {
              const items = farmerApplications.filter((f) => f.province === prov.name);
              return (
                <Card key={prov.id} className="p-3 mb-2">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <h4 className="text-sm font-semibold">{prov.name}</h4>
                      <Badge className="text-xs">{items.length}</Badge>
                    </div>
                  </div>
                  {items.length === 0 ? (
                    <p className="text-xs text-muted-foreground">Tidak ada pengajuan di provinsi ini.</p>
                  ) : (
                    items.map((req) => (
                      <div
                        key={req.id}
                        onClick={() => setSelectedRequest(req)}
                        className={`p-2 rounded cursor-pointer flex items-start gap-2 ${selectedRequest?.id === req.id ? "ring-2 ring-accent bg-accent/10" : "hover:bg-muted/50"} ${getStatusColor(req.status)}`}
                      >
                        <Users className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xs font-semibold text-foreground truncate">{req.name}</h3>
                          <p className="text-[10px] text-muted-foreground">{req.commodity} • {req.area} Ha</p>
                          <Badge variant="outline" className="text-[9px] mt-1">{req.status}</Badge>
                        </div>
                      </div>
                    ))
                  )}
                </Card>
              );
            })
          )}
        </motion.div>

        {/* Detail */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-4"
        >
          {selectedRequest ? (
            <>
              <Card className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-bold text-foreground">
                      {selectedRequest.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {selectedRequest.commodity} • {selectedRequest.province}
                    </p>
                  </div>
                  <Badge variant="default">{selectedRequest.status}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="p-2 bg-muted/50 rounded">
                    <p className="text-xs text-muted-foreground">Luas Lahan</p>
                    <p className="font-semibold text-xs">{selectedRequest.area} Ha</p>
                  </div>
                  <div className="p-2 bg-muted/50 rounded">
                    <p className="text-xs text-muted-foreground">Tanggal Ajuan</p>
                    <p className="font-semibold text-xs">{selectedRequest.date}</p>
                  </div>
                </div>
              </Card>
              {selectedRequest.status === "pending" && (
                <Card className="p-4">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSelectedRequest(r => r ? { ...r, status: "approved" } : r);
                    }}
                  >
                    ACC Subsidi
                  </Button>
                </Card>
              )}
            </>
          ) : (
            <Card className="p-6 text-center h-96 flex items-center justify-center">
              <div>
                <MapPin className="w-8 h-8 mx-auto text-muted-foreground/50 mb-2" />
                <p className="text-sm text-muted-foreground">Pilih pengajuan subsidi untuk detail</p>
              </div>
            </Card>
          )}
        </motion.div>
      </div>

      {/* Commodity Stats */}
      {farmerApplications.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Distribusi Komoditas
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {Object.entries(
                farmerApplications.reduce<Record<string, number>>((acc, f) => {
                  acc[f.commodity] = (acc[f.commodity] || 0) + 1;
                  return acc;
                }, {})
              ).map(([commodity, count]) => (
                <div key={commodity} className="p-3 bg-muted/50 rounded text-center">
                  <p className="text-sm font-semibold text-foreground">{count}</p>
                  <p className="text-xs text-muted-foreground">{commodity}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
