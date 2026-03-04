import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { plantingRecords, harvestRecords, farmerApplications } from "@/data/mockData";
import { CheckCircle2, AlertCircle, FileText, Sprout, Leaf, Clock, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FinancingRequest {
  id: string;
  farmerId: string;
  farmerName: string;
  komoditas: string;
  jumlahPinjaman: number;
  tenor: number;
  bankName: string;
  tujuanPendanaan: string;
  jenisJaminan: string;
  status: "submitted" | "approved" | "rejected" | "disbursed";
  submissionDate: string;
  createdAt: string;
  history?: Array<{ status: string; date: string; note: string }>;
}

const mockFinancingRequests: FinancingRequest[] = [
  {
    id: "P001",
    farmerId: "F001",
    farmerName: "Ahmad Suryadi",
    komoditas: "Padi",
    jumlahPinjaman: 50000000,
    tenor: 24,
    bankName: "Bank Rakyat Indonesia",
    tujuanPendanaan: "Membeli mesin pengolahan",
    jenisJaminan: "",
    status: "approved",
    submissionDate: "2024-02-10",
    createdAt: "2024-02-10",
    history: [
      { status: "submitted", date: "2024-02-10", note: "Pengajuan diterima" },
      { status: "approved", date: "2024-02-12", note: "Disetujui oleh bank" },
    ],
  },
  {
    id: "P002",
    farmerId: "F003",
    farmerName: "Dewi Sartika",
    komoditas: "Jagung",
    jumlahPinjaman: 35000000,
    tenor: 12,
    bankName: "Bank Mandiri",
    tujuanPendanaan: "Modal tanam musim ini",
    jenisJaminan: "",
    status: "submitted",
    submissionDate: "2024-02-15",
    createdAt: "2024-02-15",
    history: [
      { status: "submitted", date: "2024-02-15", note: "Pengajuan diterima" },
    ],
  },
];

export default function BankKURAnalysisPage() {
  const { toast } = useToast();
  const [selectedRequest, setSelectedRequest] = useState<FinancingRequest | null>(
    mockFinancingRequests[0]
  );
  const [requests, setRequests] = useState<FinancingRequest[]>(mockFinancingRequests);

  const selectedFarmer =
    selectedRequest &&
    farmerApplications.find((f) => f.id === selectedRequest.farmerId);

  // Get data tanam for selected farmer
  const farmerPlantingRecords = selectedRequest
    ? plantingRecords.filter((p) => p.farmerId === selectedRequest.farmerId)
    : [];

  // Get data panen for selected farmer
  const farmerHarvestRecords = selectedRequest
    ? harvestRecords.filter((h) => h.farmerId === selectedRequest.farmerId)
    : [];

  const handleApproveRequest = (id: string) => {
    setRequests((prevRequests) =>
      prevRequests.map((req) =>
        req.id === id
          ? {
              ...req,
              status: "approved",
              history: [
                ...(req.history || []),
                {
                  status: "approved",
                  date: new Date().toLocaleDateString("id-ID"),
                  note: "Disetujui oleh bank",
                },
              ],
            }
          : req
      )
    );
    toast({
      title: "Pengajuan Disetujui",
      description: "Pengajuan KUR telah disetujui dan siap untuk pencairan.",
    });
  };

  const handleDisburseRequest = (id: string) => {
    setRequests((prevRequests) =>
      prevRequests.map((req) =>
        req.id === id
          ? {
              ...req,
              status: "disbursed",
              history: [
                ...(req.history || []),
                {
                  status: "disbursed",
                  date: new Date().toLocaleDateString("id-ID"),
                  note: "Dana berhasil dicairkan",
                },
              ],
            }
          : req
      )
    );
    toast({
      title: "Dana Dicairkan",
      description: "Dana KUR berhasil dicairkan ke rekening petani.",
    });
  };

  const handleRejectRequest = (id: string) => {
    setRequests((prevRequests) =>
      prevRequests.map((req) =>
        req.id === id
          ? {
              ...req,
              status: "rejected",
              history: [
                ...(req.history || []),
                {
                  status: "rejected",
                  date: new Date().toLocaleDateString("id-ID"),
                  note: "Pengajuan ditolak",
                },
              ],
            }
          : req
      )
    );
    toast({
      title: "Pengajuan Ditolak",
      description: "Pengajuan KUR telah ditolak.",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "submitted":
        return "bg-yellow-50";
      case "approved":
        return "bg-blue-50";
      case "disbursed":
        return "bg-green-50";
      case "rejected":
        return "bg-red-50";
      default:
        return "bg-gray-50";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "submitted":
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      case "approved":
        return <CheckCircle2 className="w-4 h-4 text-blue-600" />;
      case "disbursed":
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case "rejected":
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          Analisis KUR Bank
        </h1>
        <p className="text-sm text-muted-foreground">
          Lihat pengajuan KUR petani beserta data tanam & panen mereka
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Daftar Pengajuan KUR */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1 space-y-3"
        >
          <h2 className="text-sm font-semibold text-foreground">Pengajuan KUR</h2>
          <div className="max-h-[700px] overflow-y-auto space-y-2">
            {requests.map((req) => (
              <Card
                key={req.id}
                onClick={() => setSelectedRequest(req)}
                className={`p-3 cursor-pointer transition ${
                  selectedRequest?.id === req.id
                    ? "ring-2 ring-accent bg-accent/10"
                    : "hover:bg-muted/50"
                } ${getStatusColor(req.status)}`}
              >
                <div className="flex items-start gap-2">
                  {getStatusIcon(req.status)}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-semibold text-foreground truncate">
                      {req.farmerName}
                    </h3>
                    <p className="text-[10px] text-muted-foreground truncate">
                      {req.komoditas} • Rp {(req.jumlahPinjaman / 1e6).toFixed(0)}M
                    </p>
                    <Badge variant="outline" className="text-[9px] mt-1">
                      {req.status === "submitted" && "Menunggu"}
                      {req.status === "approved" && "Disetujui"}
                      {req.status === "disbursed" && "Dicairkan"}
                      {req.status === "rejected" && "Ditolak"}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Detail Pengajuan & Data Tanam/Panen */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-4"
        >
          {selectedRequest ? (
            <>
              {/* Detail Pengajuan */}
              <Card className="p-4 bg-gradient-to-br from-primary/10 to-accent/10">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {selectedRequest.farmerName}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      ID: {selectedRequest.farmerId}
                    </p>
                    {selectedFarmer && (
                      <p className="text-xs text-muted-foreground">
                        {selectedFarmer.address} • {selectedFarmer.phone}
                      </p>
                    )}
                  </div>
                  <Badge>{selectedRequest.status}</Badge>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                  <div className="p-2 bg-white/50 rounded">
                    <p className="text-muted-foreground">Komoditas</p>
                    <p className="font-semibold">{selectedRequest.komoditas}</p>
                  </div>
                  <div className="p-2 bg-white/50 rounded">
                    <p className="text-muted-foreground">Jumlah Pinjaman</p>
                    <p className="font-semibold">
                      Rp {selectedRequest.jumlahPinjaman.toLocaleString()}
                    </p>
                  </div>
                  <div className="p-2 bg-white/50 rounded">
                    <p className="text-muted-foreground">Tenor</p>
                    <p className="font-semibold">{selectedRequest.tenor} bulan</p>
                  </div>
                  <div className="p-2 bg-white/50 rounded">
                    <p className="text-muted-foreground">Bank</p>
                    <p className="font-semibold text-xs">{selectedRequest.bankName}</p>
                  </div>
                </div>

                <div className="p-2 bg-white/50 rounded text-xs mb-3">
                  <p className="text-muted-foreground">Tujuan Pendanaan</p>
                  <p className="font-semibold">{selectedRequest.tujuanPendanaan}</p>
                </div>

                {selectedRequest.status === "submitted" ? (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleApproveRequest(selectedRequest.id)}
                      className="flex-1 gradient-primary text-primary-foreground text-xs"
                    >
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Setujui
                    </Button>
                  </div>
                ) : selectedRequest.status === "approved" ? (
                  <Button
                    size="sm"
                    onClick={() => handleDisburseRequest(selectedRequest.id)}
                    className="w-full gradient-success text-success-foreground text-xs"
                  >
                    💰 Cairkan Dana
                  </Button>
                ) : selectedRequest.status === "disbursed" ? (
                  <div className="p-2 bg-success/20 rounded border border-success/50">
                    <p className="text-xs text-success-foreground font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Dana telah dicairkan
                    </p>
                  </div>
                ) : null}
              </Card>

              {/* Tabs untuk Data Tanam & Panen */}
              <Card className="p-4">
                <Tabs defaultValue="tanam" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="tanam" className="text-xs flex items-center gap-1">
                      <Sprout className="w-4 h-4" />
                      Data Tanam
                    </TabsTrigger>
                    <TabsTrigger value="panen" className="text-xs flex items-center gap-1">
                      <Leaf className="w-4 h-4" />
                      Data Panen
                    </TabsTrigger>
                  </TabsList>

                  {/* Data Tanam */}
                  <TabsContent value="tanam" className="mt-4">
                    <div className="overflow-x-auto">
                      {farmerPlantingRecords.length > 0 ? (
                        <Table className="text-xs">
                          <TableHeader>
                            <TableRow>
                              <TableHead className="text-[10px]">ID</TableHead>
                              <TableHead className="text-[10px]">Komoditas</TableHead>
                              <TableHead className="text-[10px]">Luas (Ha)</TableHead>
                              <TableHead className="text-[10px]">Tgl Tanam</TableHead>
                              <TableHead className="text-[10px]">Jenis Benih</TableHead>
                              <TableHead className="text-[10px]">Subsidi</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {farmerPlantingRecords.map((rec) => (
                              <TableRow key={rec.id}>
                                <TableCell className="font-mono text-[10px]">{rec.id}</TableCell>
                                <TableCell className="text-[10px]">{rec.komoditas}</TableCell>
                                <TableCell className="text-[10px]">{rec.luasTanam}</TableCell>
                                <TableCell className="text-[10px]">{rec.tanggalTanam}</TableCell>
                                <TableCell className="text-[10px]">{rec.jenisBenih}</TableCell>
                                <TableCell className="text-[10px]">
                                  {rec.pakaiBsubsidi ? "Ya" : "Tidak"}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      ) : (
                        <div className="p-4 text-center">
                          <Sprout className="w-8 h-8 mx-auto text-muted-foreground/50 mb-2" />
                          <p className="text-xs text-muted-foreground">
                            Belum ada data tanam untuk petani ini
                          </p>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  {/* Data Panen */}
                  <TabsContent value="panen" className="mt-4">
                    <div className="overflow-x-auto">
                      {farmerHarvestRecords.length > 0 ? (
                        <Table className="text-xs">
                          <TableHeader>
                            <TableRow>
                              <TableHead className="text-[10px]">ID</TableHead>
                              <TableHead className="text-[10px]">Komoditas</TableHead>
                              <TableHead className="text-[10px]">Luas (Ha)</TableHead>
                              <TableHead className="text-[10px]">Tgl Panen</TableHead>
                              <TableHead className="text-[10px]">Hasil (Kg)</TableHead>
                              <TableHead className="text-[10px]">Harga/Kg</TableHead>
                              <TableHead className="text-[10px]">Total</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {farmerHarvestRecords.map((rec) => (
                              <TableRow key={rec.id}>
                                <TableCell className="font-mono text-[10px]">{rec.id}</TableCell>
                                <TableCell className="text-[10px]">{rec.komoditas}</TableCell>
                                <TableCell className="text-[10px]">{rec.luasPanen}</TableCell>
                                <TableCell className="text-[10px]">{rec.tanggalPanen}</TableCell>
                                <TableCell className="text-[10px]">
                                  {rec.totalHasilPanen.toLocaleString()}
                                </TableCell>
                                <TableCell className="text-[10px]">
                                  Rp {rec.hargaJual.toLocaleString()}
                                </TableCell>
                                <TableCell className="text-[10px] font-semibold">
                                  Rp {rec.totalPenjualan.toLocaleString()}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      ) : (
                        <div className="p-4 text-center">
                          <Leaf className="w-8 h-8 mx-auto text-muted-foreground/50 mb-2" />
                          <p className="text-xs text-muted-foreground">
                            Belum ada data panen untuk petani ini
                          </p>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </Card>

              {/* Summary */}
              {(farmerPlantingRecords.length > 0 || farmerHarvestRecords.length > 0) && (
                <Card className="p-4 bg-muted/50">
                  <h4 className="text-xs font-semibold text-foreground mb-2">
                    📊 Ringkasan Performa
                  </h4>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <p className="text-muted-foreground">Total Tanam</p>
                      <p className="font-semibold text-accent">
                        {farmerPlantingRecords.length} kali
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Total Panen</p>
                      <p className="font-semibold text-success">
                        {farmerHarvestRecords.length} kali
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Success Rate</p>
                      <p className="font-semibold text-primary">
                        {farmerPlantingRecords.length > 0
                          ? Math.round(
                              (farmerHarvestRecords.length /
                                farmerPlantingRecords.length) *
                                100
                            )
                          : 0}
                        %
                      </p>
                    </div>
                  </div>
                </Card>
              )}

              {/* Riwayat Status KUR */}
              <Card className="p-4">
                <h4 className="text-xs font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Riwayat Status KUR
                </h4>
                <div className="space-y-3">
                  {selectedRequest?.history && selectedRequest.history.length > 0 ? (
                    selectedRequest.history.map((entry, idx) => (
                      <div key={idx} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              entry.status === "submitted"
                                ? "bg-yellow-100"
                                : entry.status === "approved"
                                  ? "bg-blue-100"
                                  : entry.status === "disbursed"
                                    ? "bg-green-100"
                                    : "bg-red-100"
                            }`}
                          >
                            {entry.status === "submitted" && (
                              <Clock className="w-4 h-4 text-yellow-600" />
                            )}
                            {entry.status === "approved" && (
                              <CheckCircle2 className="w-4 h-4 text-blue-600" />
                            )}
                            {entry.status === "disbursed" && (
                              <CheckCircle2 className="w-4 h-4 text-green-600" />
                            )}
                            {entry.status === "rejected" && (
                              <XCircle className="w-4 h-4 text-red-600" />
                            )}
                          </div>
                          {idx < (selectedRequest.history?.length || 0) - 1 && (
                            <div className="w-0.5 h-8 bg-border mt-1"></div>
                          )}
                        </div>
                        <div className="flex-1 pt-1">
                          <p className="text-xs font-semibold text-foreground capitalize">
                            {entry.status === "submitted"
                              ? "Menunggu Review"
                              : entry.status === "approved"
                                ? "Disetujui"
                                : entry.status === "disbursed"
                                  ? "Dana Cair"
                                  : "Ditolak"}
                          </p>
                          <p className="text-[10px] text-muted-foreground">{entry.note}</p>
                          <p className="text-[9px] text-muted-foreground/70">{entry.date}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-muted-foreground">Belum ada riwayat</p>
                  )}
                </div>

                {/* Action Buttons */}
                {selectedRequest && selectedRequest.status === "submitted" && (
                  <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                    <Button
                      size="sm"
                      onClick={() => handleApproveRequest(selectedRequest.id)}
                      className="flex-1 gradient-primary text-primary-foreground text-xs"
                    >
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Setujui
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleRejectRequest(selectedRequest.id)}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white text-xs"
                    >
                      <XCircle className="w-3 h-3 mr-1" />
                      Tolak
                    </Button>
                  </div>
                )}
                {selectedRequest && selectedRequest.status === "approved" && (
                  <Button
                    size="sm"
                    onClick={() => handleDisburseRequest(selectedRequest.id)}
                    className="w-full gradient-success text-success-foreground text-xs mt-4"
                  >
                    💰 Cairkan Dana
                  </Button>
                )}
              </Card>
            </>
          ) : (
            <Card className="p-6 text-center h-96 flex items-center justify-center">
              <div>
                <FileText className="w-8 h-8 mx-auto text-muted-foreground/50 mb-2" />
                <p className="text-sm text-muted-foreground">
                  Pilih pengajuan KUR untuk melihat detail
                </p>
              </div>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}
