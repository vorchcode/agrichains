import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";

// simple mock data; in a real app this would come from a backend or context state
const initialProfile = {
  name: "Ahmad Suryadi",
  nik: "3201123456789012",
  npwp: "12.345.678.9-012.345",
  phone: "081234567890",
  address: "Desa Sukamaju, Kecamatan Sukatani, Kabupaten Sukamulya",
  bankAccount: "1234567890 (BRI)",
};

export default function FarmerProfilePage() {
  const { userName } = useAuth();
  const [profile, setProfile] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState(initialProfile);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const saveProfile = () => {
    setProfile(formData);
    setEditing(false);
  };

  const cancelEdit = () => {
    setFormData(profile);
    setEditing(false);
  };

  return (
    <div className="p-8 space-y-8 w-full">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">Profil Petani</h1>
          <p className="text-sm text-muted-foreground">Informasi akun dan data pribadi Anda</p>
        </div>
        <div>
          {editing ? (
            <>
              <button onClick={saveProfile} className="btn btn-sm mr-2 bg-success text-white">Simpan</button>
              <button onClick={cancelEdit} className="btn btn-sm bg-muted text-white">Batal</button>
            </>
          ) : (
            <button onClick={() => setEditing(true)} className="btn btn-sm bg-primary text-white">Edit</button>
          )}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl p-8 shadow-card space-y-6 text-base w-full">
        <div className="flex items-center gap-4">
          <Avatar className="w-20 h-20">
            <AvatarImage src="https://via.placeholder.com/150" alt="Avatar" />
            <AvatarFallback>PS</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-semibold">{editing ? formData.name : profile.name}</h2>
          </div>
        </div>

        <div className="space-y-4 text-sm">
          <div>
            <strong>NIK:</strong>{" "}
            {editing ? (
              <input name="nik" value={formData.nik} onChange={handleChange} className="input input-bordered w-full" />
            ) : (
              profile.nik
            )}
          </div>
          <div>
            <strong>NPWP:</strong>{" "}
            {editing ? (
              <input name="npwp" value={formData.npwp} onChange={handleChange} className="input input-bordered w-full" />
            ) : (
              profile.npwp
            )}
          </div>
          <div>
            <strong>Telepon:</strong>{" "}
            {editing ? (
              <input name="phone" value={formData.phone} onChange={handleChange} className="input input-bordered w-full" />
            ) : (
              profile.phone
            )}
          </div>
          <div>
            <strong>Alamat:</strong>{" "}
            {editing ? (
              <textarea name="address" value={formData.address} onChange={handleChange} className="textarea textarea-bordered w-full" />
            ) : (
              profile.address
            )}
          </div>
          <div>
            <strong>Rekening Bank:</strong>{" "}
            {editing ? (
              <input name="bankAccount" value={formData.bankAccount} onChange={handleChange} className="input input-bordered w-full" />
            ) : (
              profile.bankAccount
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}