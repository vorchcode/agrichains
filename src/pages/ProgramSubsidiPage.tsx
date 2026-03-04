import { useState } from "react";
import { motion } from "framer-motion";
import { ongoingSubsidyPrograms } from "@/data/mockData";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, Clock, AlertCircle, Calendar } from "lucide-react";

export default function ProgramSubsidiPage() {
  const [selectedTab, setSelectedTab] = useState("semua");

  const filteredPrograms =
    selectedTab === "semua"
      ? ongoingSubsidyPrograms
      : selectedTab === "tersedia"
        ? ongoingSubsidyPrograms.filter((p) => p.available)
        : ongoingSubsidyPrograms.filter((p) => !p.available);

  const stats = {
    total: ongoingSubsidyPrograms.length,
    available: ongoingSubsidyPrograms.filter((p) => p.available).length,
    closed: ongoingSubsidyPrograms.filter((p) => !p.available).length,
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          Program Subsidi Pertanian
        </h1>
        <p className="text-sm text-muted-foreground">
          Lihat daftar program subsidi yang sedang berjalan dan daftar untuk mendapatkan subsidi
        </p>
      </div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-3"
      >
        <Card className="p-4 text-center">
          <p className="text-2xl font-bold text-accent">{stats.total}</p>
          <p className="text-xs text-muted-foreground mt-1">Total Program</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-2xl font-bold text-success">{stats.available}</p>
          <p className="text-xs text-muted-foreground mt-1">Program Sedang Berjalan</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-2xl font-bold text-muted-foreground">{stats.closed}</p>
          <p className="text-xs text-muted-foreground mt-1">Tutup Pendaftaran</p>
        </Card>
      </motion.div>

      {/* Segmented Control */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
<TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="semua">Semua Program</TabsTrigger>
            <TabsTrigger value="tersedia">Sedang Berjalan</TabsTrigger>
            <TabsTrigger value="tertutup">Tertutup</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedTab} className="space-y-3 mt-4">
            {filteredPrograms.length === 0 ? (
              <Card className="p-8 text-center">
                <AlertCircle className="w-10 h-10 mx-auto text-muted-foreground/50 mb-2" />
                <p className="text-sm text-muted-foreground">
                  {selectedTab === "tersedia"
                    ? "Tidak ada program yang tersedia saat ini"
                    : "Tidak ada program dalam kategori ini"}
                </p>
              </Card>
            ) : (
              filteredPrograms.map((program) => (
                <Card
                  key={program.id}
                  className={`p-5 transition hover:shadow-md ${
                    !program.available ? "opacity-70 bg-muted/30" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">
                          {program.name}
                        </h3>
                        <Badge
                          variant={program.available ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {program.available ? "Buka" : "Tutup"}
                        </Badge>
                      </div>

                      <p className="text-sm text-muted-foreground mb-3">
                        {program.description}
                      </p>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span className="text-muted-foreground">
                            Deadline: {new Date(program.deadline).toLocaleDateString("id-ID")}
                          </span>
                        </div>
                        {program.available && (
                          <div className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-success" />
                            <span className="text-success font-medium">
                              Siap untuk pendaftaran
                            </span>
                          </div>
                        )}
                        {!program.available && (
                          <div className="flex items-center gap-2 text-sm">
                            <Clock className="w-4 h-4 text-warning" />
                            <span className="text-warning font-medium">
                              Pendaftaran ditutup
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="text-right text-xs text-muted-foreground">
                      <p>ID Program</p>
                      <p className="font-mono font-semibold text-foreground">
                        {program.id}
                      </p>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="p-4 bg-accent/10 border-accent/20">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <div className="text-sm text-foreground">
              <p className="font-semibold mb-1">Tips Pendaftaran</p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>Pastikan data profil pertanian Anda sudah lengkap sebelum mendaftar</li>
                <li>Pilih program yang sesuai dengan komoditas dan luas lahan Anda</li>
                <li>Perhatikan deadline pendaftaran untuk setiap program</li>
                <li>Hubungi dinas pertanian setempat jika ada pertanyaan</li>
              </ul>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
