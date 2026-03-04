import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

interface Program {
  id: string;
  name: string;
  active: boolean;
  budget: number; // in IDR
  description?: string;
}

const initialPrograms: Program[] = [
  { id: "PRG-001", name: "Subsidi Pupuk", active: true, budget: 15000000000, description: "Subsidi pupuk untuk petani skala kecil" },
  { id: "PRG-002", name: "Pengembangan Irigasi", active: false, budget: 8000000000, description: "Pembangunan jaringan irigasi mikro" },
  { id: "PRG-003", name: "Pelatihan Petani", active: true, budget: 1200000000, description: "Program peningkatan kapasitas petani" },
];

export default function ProgramControlPage() {
  const { role } = useAuth();
  const { toast } = useToast();
  const [programs, setPrograms] = useState<Program[]>(initialPrograms);
  const [editingBudget, setEditingBudget] = useState<Record<string, number>>({});

  if (role !== "kementerian") {
    return (
      <div className="p-6 text-center">
        <p className="text-muted-foreground">Halaman ini hanya dapat diakses oleh kementrian (admin).</p>
      </div>
    );
  }

  const toggleProgram = (id: string) => {
    setPrograms((prev) => prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p)));
    const p = programs.find((x) => x.id === id);
    toast({ title: `Program ${p?.name} ${p?.active ? 'dimatikan' : 'diaktifkan'}` });
  };

  const startEditing = (id: string, current: number) => {
    setEditingBudget((s) => ({ ...s, [id]: current }));
  };

  const applyBudget = (id: string) => {
    const val = editingBudget[id];
    if (val == null) return;
    setPrograms((prev) => prev.map((p) => (p.id === id ? { ...p, budget: val } : p)));
    toast({ title: "Budget diperbarui", description: `Budget program diperbarui menjadi Rp ${val.toLocaleString()}` });
    setEditingBudget((s) => {
      const c = { ...s };
      delete c[id];
      return c;
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">Kontrol Program Kementrian</h1>
        <p className="text-sm text-muted-foreground">Aktifkan, nonaktifkan, dan sesuaikan anggaran program berjalan.</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid gap-4">
        {programs.map((p) => (
          <div key={p.id} className="bg-card rounded-xl p-4 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{p.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${p.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {p.active ? 'Aktif' : 'Nonaktif'}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{p.description}</p>
                <p className="mt-2 text-sm">Budget: <strong>Rp {p.budget.toLocaleString()}</strong></p>
              </div>

              <div className="flex flex-col items-end gap-2">
                <button onClick={() => toggleProgram(p.id)} className="px-3 py-1 rounded bg-primary text-primary-foreground text-sm">
                  {p.active ? 'Matikan' : 'Aktifkan'}
                </button>
                {editingBudget[p.id] == null ? (
                  <button onClick={() => startEditing(p.id, p.budget)} className="px-3 py-1 rounded border text-sm">Ubah Budget</button>
                ) : (
                  <div className="flex gap-2">
                    <Input type="number" value={String(editingBudget[p.id])} onChange={(e) => setEditingBudget((s) => ({ ...s, [p.id]: Number(e.target.value) }))} className="w-36" />
                    <Button onClick={() => applyBudget(p.id)}>Simpan</Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
