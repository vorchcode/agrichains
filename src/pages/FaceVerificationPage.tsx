import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ongoingSubsidyPrograms } from "@/data/mockData";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Camera, CheckCircle2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface SubsidyApplication {
  id: string;
  farmerId: string;
  farmerName: string;
  subsidyType: string;
  amount: number;
  status: "submitted" | "verified" | "approved";
  submissionDate: string;
  faceVerified: boolean;
  programId?: string;
  programName?: string;
}

const mockApplications: SubsidyApplication[] = [
  {
    id: "S001",
    farmerId: "F001",
    farmerName: "Ahmad Suryadi",
    subsidyType: "Pupuk",
    amount: 3500000,
    status: "submitted",
    submissionDate: "2024-02-20",
    faceVerified: false,
  },
  {
    id: "S002",
    farmerId: "F003",
    farmerName: "Dewi Sartika",
    subsidyType: "Benih",
    amount: 2000000,
    status: "verified",
    submissionDate: "2024-02-18",
    faceVerified: true,
  },
];

export default function AjukanSubsidiPage() {
  const { toast } = useToast();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [applications, setApplications] = useState<SubsidyApplication[]>(mockApplications);
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);

  const [formData, setFormData] = useState({
    subsidyType: "",
    amount: "",
    komoditas: "",
    alasan: "",
    programId: "",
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

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    const newApp: SubsidyApplication = {
      id: `S${String(applications.length + 1).padStart(3, "0")}`,
      farmerId: "F001",
      farmerName: "Ahmad Suryadi",
      subsidyType: formData.subsidyType,
      amount: parseFloat(formData.amount),
      status: "submitted",
      submissionDate: new Date().toISOString().split("T")[0],
      faceVerified: false,
      programId: (formData as any).programId || undefined,
      programName: ongoingSubsidyPrograms.find(p => p.id === (formData as any).programId)?.name || undefined,
    };

    setApplications([newApp, ...applications]);
    toast({
      title: "Pengajuan Subsidi Berhasil!",
      description: "Pengajuan Anda telah diterima. Lakukan verifikasi wajah untuk validasi.",
    });

    setFormData({
      subsidyType: "",
      amount: "",
      komoditas: "",
      alasan: "",
      programId: "",
    });
  };

  const triggerFaceVerification = (id: string) => {
    setVerifyingId(id);
    fileRef.current?.click();
  };

  const onFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f || !verifyingId) return;

    setVerifying(true);
    toast({ title: "Memproses verifikasi wajah...", description: "Mohon tunggu..." });

    // Simulate face recognition
    setTimeout(() => {
      setApplications(prev =>
        prev.map(app =>
          app.id === verifyingId
            ? { ...app, status: "verified", faceVerified: true }
            : app
        )
      );

      toast({
        title: "Verifikasi Wajah Berhasil!",
        description: "Subsidi Anda telah tervalidasi dan siap untuk diproses lebih lanjut.",
      });

      setVerifying(false);
      setVerifyingId(null);
      if (fileRef.current) fileRef.current.value = "";
    }, 1500);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">Ajukan Subsidi</h1>
        <p className="text-sm text-muted-foreground">Ajukan permintaan subsidi dan validasi dengan face recognition</p>
      </div>

      <Tabs defaultValue="apply" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="apply">Buat Pengajuan</TabsTrigger>
          <TabsTrigger value="history">Riwayat Pengajuan</TabsTrigger>
        </TabsList>

        {/* Buat Pengajuan Tab */}
        <TabsContent value="apply" className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl p-6 shadow-card">
            <h2 className="text-lg font-semibold mb-4">Form Pengajuan Subsidi</h2>
            <form onSubmit={handleSubmitApplication} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="subsidyType">Jenis Subsidi</Label>
                  <Select value={formData.subsidyType} onValueChange={(value) => handleSelectChange("subsidyType", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih jenis subsidi" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pupuk">Subsidi Pupuk</SelectItem>
                      <SelectItem value="Benih">Subsidi Benih</SelectItem>
                      <SelectItem value="Alat">Subsidi Alat Pertanian</SelectItem>
                      <SelectItem value="Irigasi">Subsidi Irigasi</SelectItem>
                      <SelectItem value="Tunai">Bantuan Tunai Langsung</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="program">Program Subsidi (Sedang Berlangsung)</Label>
                  <Select value={formData.programId} onValueChange={(value) => handleSelectChange("programId", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih program subsidi" />
                    </SelectTrigger>
                    <SelectContent>
                      {ongoingSubsidyPrograms.map(p => (
                        <SelectItem key={p.id} value={p.id}>{p.name} {p.available ? "(Buka)" : "(Tutup)"}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="amount">Jumlah Subsidi Diminta (Rp)</Label>
                  <Input
                    id="amount"
                    name="amount"
                    type="number"
                    placeholder="Contoh: 3500000"
                    value={formData.amount}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="komoditas">Komoditas Utama</Label>
                <Select value={formData.komoditas} onValueChange={(value) => handleSelectChange("komoditas", value)}>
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
                <Label htmlFor="alasan">Alasan Pengajuan</Label>
                <Textarea
                  id="alasan"
                  name="alasan"
                  placeholder="Jelaskan alasan pengajuan subsidi ini..."
                  value={formData.alasan}
                  onChange={handleInputChange}
                  className="min-h-[100px]"
                  required
                />
              </div>

              <Button type="submit" className="w-full">Ajukan Subsidi</Button>
            </form>
          </motion.div>
        </TabsContent>

        {/* Riwayat Pengajuan Tab */}
        <TabsContent value="history" className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl p-6 shadow-card">
            <h2 className="text-lg font-semibold mb-4">Riwayat Pengajuan Subsidi</h2>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Jenis Subsidi</TableHead>
                    <TableHead>Jumlah (Rp)</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Verifikasi Wajah</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {applications.map(app => (
                    <TableRow key={app.id}>
                      <TableCell className="font-mono text-xs">{app.id}</TableCell>
                      <TableCell>{app.subsidyType}</TableCell>
                      <TableCell>Rp {app.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-xs">{app.submissionDate}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-[10px] font-medium ${
                          app.status === "verified" ? "bg-green-100 text-green-700" :
                          app.status === "approved" ? "bg-blue-100 text-blue-700" :
                          "bg-yellow-100 text-yellow-700"
                        }`}>
                          {app.status === "verified" ? "Terverifikasi" :
                           app.status === "approved" ? "Disetujui" :
                           "Menunggu"}
                        </span>
                      </TableCell>
                      <TableCell>
                        {app.faceVerified ? (
                          <span className="text-xs text-green-600 flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" /> Terverifikasi
                          </span>
                        ) : (
                          <span className="text-xs text-gray-500">Belum</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {!app.faceVerified && app.status === "submitted" && (
                          <Button
                            size="sm"
                            onClick={() => triggerFaceVerification(app.id)}
                            disabled={verifying}
                            className="inline-flex items-center gap-1"
                          >
                            <Camera className="w-4 h-4" /> Verifikasi
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>

      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFileSelected} />
    </div>
  );
}
