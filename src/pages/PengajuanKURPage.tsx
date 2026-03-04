import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { DollarSign, CheckCircle2, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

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
  },
];

export default function PengajuanKURPage() {
  const { toast } = useToast();
  const { role } = useAuth();
  const [requests, setRequests] = useState<FinancingRequest[]>(mockFinancingRequests);
  const [formSubmitted, setFormSubmitted] = useState(false);


  const [formData, setFormData] = useState({
    komoditas: "",
    jumlahPinjaman: "",
    tenor: "",
    bankName: "",
    tujuanPendanaan: "",
    jenisJaminan: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const newRequest: FinancingRequest = {
      id: `P${String(requests.length + 1).padStart(3, "0")}`,
      farmerId: "F001",
      farmerName: "Ahmad Suryadi",
      komoditas: formData.komoditas,
      jumlahPinjaman: parseFloat(formData.jumlahPinjaman),
      tenor: parseFloat(formData.tenor),
      bankName: formData.bankName,
      tujuanPendanaan: formData.tujuanPendanaan,
      jenisJaminan: formData.jenisJaminan,
      status: "submitted",
      submissionDate: new Date().toISOString().split("T")[0],
      createdAt: new Date().toLocaleString("id-ID"),
    };

    setRequests([newRequest, ...requests]);
    setFormSubmitted(true);
    toast({
      title: "Pengajuan Pendanaan Berhasil!",
      description: "Permohonan Anda telah dikirimkan kepada bank. Kami akan menghubungi Anda segera.",
    });

    setFormData({
      komoditas: "",
      jumlahPinjaman: "",
      tenor: "",
      bankName: "",
      tujuanPendanaan: "",
      jenisJaminan: "",
    });
  };

  const handleDeleteRequest = (id: string) => {
    setRequests(requests.filter(r => r.id !== id));
    toast({
      title: "Pengajuan Dihapus",
      description: "Pengajuan pendanaan telah dihapus.",
    });
  };

  const handleApproveRequest = (id: string) => {
    setRequests((prevRequests) =>
      prevRequests.map((req) =>
        req.id === id ? { ...req, status: "approved" } : req
      )
    );
    toast({
      title: "Pengajuan Disetujui",
      description: "Pengajuan pendanaan telah disetujui.",
    });
  };

  const handleRejectRequest = (id: string) => {
    setRequests((prevRequests) =>
      prevRequests.map((req) =>
        req.id === id ? { ...req, status: "rejected" } : req
      )
    );
    toast({
      title: "Pengajuan Ditolak",
      description: "Pengajuan pendanaan telah ditolak.",
    });
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      submitted: { bg: "bg-yellow-100", text: "text-yellow-700", label: "Menunggu Proses" },
      approved: { bg: "bg-green-100", text: "text-green-700", label: "Disetujui" },
      rejected: { bg: "bg-red-100", text: "text-red-700", label: "Ditolak" },
      disbursed: { bg: "bg-blue-100", text: "text-blue-700", label: "Dana Cair" },
    };
    const s = statusMap[status as keyof typeof statusMap];
    return <span className={`px-2 py-1 rounded-full text-[10px] font-medium ${s.bg} ${s.text}`}>{s.label}</span>;
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">Pengajuan KUR</h1>
        <p className="text-sm text-muted-foreground">Ajukan kredit usaha rakyat melalui bank</p>
      </div>

      <Tabs defaultValue="apply" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="apply">Ajukan Pendanaan</TabsTrigger>
          <TabsTrigger value="history">Riwayat Pengajuan</TabsTrigger>
        </TabsList>

        {/* Ajukan Pendanaan Tab */}
        <TabsContent value="apply" className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl p-6 shadow-card">
            <h2 className="text-lg font-semibold mb-4">Form Pengajuan Pendanaan</h2>
            <form onSubmit={handleSubmitRequest} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="komoditas">Komoditas</Label>
                  <Select value={formData.komoditas} onValueChange={(v) => handleSelectChange("komoditas", v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih komoditas" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Padi">Padi</SelectItem>
                      <SelectItem value="Jagung">Jagung</SelectItem>
                      <SelectItem value="Kedelai">Kedelai</SelectItem>
                      <SelectItem value="Cabai">Cabai</SelectItem>
                      <SelectItem value="Bawang">Bawang</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="jumlahPinjaman">Jumlah Pinjaman (Rp)</Label>
                  <Input
                    id="jumlahPinjaman"
                    name="jumlahPinjaman"
                    type="number"
                    placeholder="Contoh: 50000000"
                    value={formData.jumlahPinjaman}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="tenor">Tenor (Bulan)</Label>
                  <Select value={formData.tenor} onValueChange={(value) => handleSelectChange("tenor", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih tenor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12">12 Bulan</SelectItem>
                      <SelectItem value="24">24 Bulan</SelectItem>
                      <SelectItem value="36">36 Bulan</SelectItem>
                      <SelectItem value="48">48 Bulan</SelectItem>
                      <SelectItem value="60">60 Bulan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div> 

              <div>
                <Label htmlFor="bankName">Pilih Bank</Label>
                <Select value={formData.bankName} onValueChange={(value) => handleSelectChange("bankName", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih bank tujuan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bank Rakyat Indonesia">Bank Rakyat Indonesia (BRI)</SelectItem>
                    <SelectItem value="Bank Mandiri">Bank Mandiri</SelectItem>
                    <SelectItem value="Bank Negara Indonesia">Bank Negara Indonesia (BNI)</SelectItem>
                    <SelectItem value="Bank Central Asia">Bank Central Asia (BCA)</SelectItem>
                    <SelectItem value="Bank Syariah Indonesia">Bank Syariah Indonesia</SelectItem>
                    <SelectItem value="Bank Tabungan Negara">Bank Tabungan Negara (BTN)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="tujuanPendanaan">Tujuan Pendanaan</Label>
                <Textarea
                  id="tujuanPendanaan"
                  name="tujuanPendanaan"
                  placeholder="Jelaskan tujuan penggunaan dana (contoh: membeli mesin, bibit, pupuk, dll)"
                  value={formData.tujuanPendanaan}
                  onChange={handleInputChange}
                  className="min-h-[100px]"
                  required
                />
              </div>


              <Button type="submit" className="w-full">Ajukan Pendanaan</Button>
            </form>
          </motion.div>

          {formSubmitted && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center p-6 bg-success/10 rounded-lg">
              <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-2" />
              <p className="text-sm text-success">Pengajuan pendanaan berhasil dikirimkan!</p>
            </motion.div>
          )}
        </TabsContent>

        {/* Riwayat Pengajuan Tab */}
        <TabsContent value="history" className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl p-6 shadow-card">
            <h2 className="text-lg font-semibold mb-4">Riwayat Pengajuan Pendanaan</h2>
            
            {requests.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <DollarSign className="w-12 h-12 mx-auto mb-2 opacity-30" />
                <p>Belum ada pengajuan pendanaan</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Komoditas</TableHead>
                      <TableHead>Bank</TableHead>
                      <TableHead>Jumlah Pinjaman (Rp)</TableHead>
                      <TableHead>Tenor (Bln)</TableHead>
                      <TableHead>Tujuan</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {requests.map(req => (
                      <TableRow key={req.id}>
                        <TableCell className="font-mono text-xs">{req.id}</TableCell>
                        <TableCell className="text-xs">{req.komoditas}</TableCell>
                        <TableCell className="text-xs">{req.bankName}</TableCell>
                        <TableCell className="text-xs">Rp {req.jumlahPinjaman.toLocaleString()}</TableCell>
                        <TableCell className="text-xs">{req.tenor}</TableCell>
                        <TableCell className="text-xs max-w-xs truncate">{req.tujuanPendanaan}</TableCell>
                        <TableCell>{getStatusBadge(req.status)}</TableCell>
                        <TableCell className="text-xs">{req.submissionDate}</TableCell>
                        <TableCell>
                          {req.status === "submitted" && role === "bank" && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleApproveRequest(req.id)}
                                className="text-success hover:bg-success/10 p-1 rounded"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleRejectRequest(req.id)}
                                className="text-destructive hover:bg-destructive/10 p-1 rounded"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
