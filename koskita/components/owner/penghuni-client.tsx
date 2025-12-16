'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Plus, Search, MoreVertical, FileText, Trash, UserX, Sparkles } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { StatusBadge } from '@/components/shared/status-badge'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { FloatLabelInput } from '@/components/ui/float-label-input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from 'sonner'
import { createTenant, archiveTenant } from '@/lib/actions/tenant.actions'
import { uploadImage } from '@/lib/actions/upload.actions'
import { Penghuni, Kamar } from '@prisma/client'

type TenantWithRelations = Penghuni & {
  kamar: Kamar
  user: { email: string }
}

interface PenghuniClientProps {
  initialTenants: TenantWithRelations[]
  availableRooms: Kamar[]
  ownerId: string
}

export function PenghuniClient({ initialTenants, availableRooms, ownerId }: PenghuniClientProps) {
  const [tenants, setTenants] = useState<TenantWithRelations[]>(initialTenants)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const [formData, setFormData] = useState({
    namaLengkap: '',
    email: '',
    noIdentitas: '',
    noTelepon: '',
    alamatAsal: '',
    kamarId: '',
    tanggalCheckIn: new Date().toISOString().split('T')[0],
    fotoKTP: ''
  })
  const [ktpFile, setKtpFile] = useState<File | null>(null)

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      let ktpUrl = ''
      if (ktpFile) {
        const formDataUpload = new FormData()
        formDataUpload.append('file', ktpFile)
        ktpUrl = await uploadImage(formDataUpload)
      }

      const result = await createTenant({
        ...formData,
        fotoKTP: ktpUrl,
        tanggalCheckIn: new Date(formData.tanggalCheckIn)
      }, ownerId)

      if (result.success && result.data) {
        toast.success('Penghuni berhasil ditambahkan')
        setIsAddOpen(false)
        // Reset form
        setFormData({
          namaLengkap: '',
          email: '',
          noIdentitas: '',
          noTelepon: '',
          alamatAsal: '',
          kamarId: '',
          tanggalCheckIn: new Date().toISOString().split('T')[0],
          fotoKTP: ''
        })
        setKtpFile(null)
        // Update local state (simplified, ideally re-fetch or use result)
        // Since result.data is complex, we might just rely on revalidatePath and router.refresh()
        // But for now let's just reload the page to be safe or assume server action revalidates
        window.location.reload() 
      } else {
        toast.error(result.error || 'Gagal menambahkan penghuni')
      }
    } catch (error) {
      console.error(error)
      toast.error(error instanceof Error ? error.message : 'Terjadi kesalahan')
    } finally {
      setIsLoading(false)
    }
  }

  const handleArchive = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menonaktifkan penghuni ini? Kamar akan menjadi kosong.')) return

    const result = await archiveTenant(id)
    if (result.success) {
      toast.success('Penghuni berhasil dinonaktifkan')
      setTenants(tenants.filter(t => t.id !== id))
    } else {
      toast.error(result.error || 'Gagal menonaktifkan penghuni')
    }
  }

  const filteredTenants = tenants.filter(tenant => 
    tenant.namaLengkap.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tenant.kamar.nomorKamar.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#0D0E14] text-white font-sans selection:bg-purple-500/30 -m-8 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-medium text-white">Daftar Penghuni</h2>
            <p className="text-gray-500 text-sm mt-1">Kelola data penghuni dan status sewa</p>
          </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-lg shadow-purple-900/20">
              <Plus className="w-4 h-4" />
              <span>Tambah Penghuni</span>
            </button>
          </DialogTrigger>
          <DialogContent className="bg-[#1A1B23] border-gray-800 text-white sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle className="text-white">Tambah Penghuni Baru</DialogTitle>
              <DialogDescription className="text-gray-400">
                Isi data lengkap penghuni baru. Password default: 123456
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="text-gray-400">Nama Lengkap</Label>
                  <Input 
                    value={formData.namaLengkap}
                    onChange={(e) => setFormData({...formData, namaLengkap: e.target.value})}
                    required
                    className="bg-[#13141C] border-gray-800 text-white focus:border-purple-500"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-gray-400">Email (untuk login)</Label>
                  <Input 
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="bg-[#13141C] border-gray-800 text-white focus:border-purple-500"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-gray-400">No. KTP / Identitas</Label>
                  <Input 
                    value={formData.noIdentitas}
                    onChange={(e) => setFormData({...formData, noIdentitas: e.target.value})}
                    required
                    className="bg-[#13141C] border-gray-800 text-white focus:border-purple-500"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="ktp-upload" className="text-xs text-gray-500">Foto KTP (Opsional)</Label>
                  <Input 
                    id="ktp-upload"
                    type="file" 
                    accept="image/*"
                    onChange={(e) => setKtpFile(e.target.files?.[0] || null)}
                    className="cursor-pointer bg-[#13141C] border-gray-800 text-gray-400 file:text-white file:bg-gray-800"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-gray-400">No. Telepon</Label>
                  <Input 
                    value={formData.noTelepon}
                    onChange={(e) => setFormData({...formData, noTelepon: e.target.value})}
                    required
                    className="bg-[#13141C] border-gray-800 text-white focus:border-purple-500"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-400">Alamat Asal</Label>
                <Input 
                  value={formData.alamatAsal}
                  onChange={(e) => setFormData({...formData, alamatAsal: e.target.value})}
                  required
                  className="bg-[#13141C] border-gray-800 text-white focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-400">Pilih Kamar</Label>
                  <Select 
                    value={formData.kamarId} 
                    onValueChange={(val) => setFormData({...formData, kamarId: val})}
                  >
                    <SelectTrigger className="bg-[#13141C] border-gray-800 text-white">
                      <SelectValue placeholder="Pilih kamar kosong" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1B23] border-gray-800 text-white">
                      {availableRooms.map(room => (
                        <SelectItem key={room.id} value={room.id} className="focus:bg-[#242632] focus:text-white">
                          Kamar {room.nomorKamar} - {room.tipe}
                        </SelectItem>
                      ))}
                      {availableRooms.length === 0 && (
                        <SelectItem value="none" disabled className="text-gray-500">Tidak ada kamar kosong</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-gray-400">Tanggal Masuk</Label>
                  <Input 
                    type="date"
                    value={formData.tanggalCheckIn}
                    onChange={(e) => setFormData({...formData, tanggalCheckIn: e.target.value})}
                    required
                    className="bg-[#13141C] border-gray-800 text-white focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="ghost" onClick={() => setIsAddOpen(false)} className="text-gray-400 hover:text-white hover:bg-white/10">
                  Batal
                </Button>
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white" disabled={isLoading}>
                  {isLoading ? 'Menyimpan...' : 'Simpan Data'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-[#1A1B23] rounded-2xl border border-gray-800 overflow-hidden">
        <div className="p-6 border-b border-gray-800 flex gap-4">
          <div className="relative flex-1 max-w-sm group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-purple-500 transition-colors" />
            <Input 
              placeholder="Cari nama atau nomor kamar..." 
              className="pl-10 bg-[#13141C] border-gray-800 text-gray-300 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 rounded-xl transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <Table>
          <TableHeader className="bg-[#13141C] border-b border-gray-800">
            <TableRow className="border-gray-800 hover:bg-transparent">
              <TableHead className="text-gray-400 font-medium">Nama Penghuni</TableHead>
              <TableHead className="text-gray-400 font-medium">Kamar</TableHead>
              <TableHead className="text-gray-400 font-medium">No. Telepon</TableHead>
              <TableHead className="text-gray-400 font-medium">Tanggal Masuk</TableHead>
              <TableHead className="text-gray-400 font-medium">Status Sewa</TableHead>
              <TableHead className="text-right text-gray-400 font-medium">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <AnimatePresence>
            {filteredTenants.map((tenant, index) => (
              <motion.tr 
                key={tenant.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
                className="group hover:bg-[#242632]/50 transition-colors border-b border-gray-800 last:border-0"
              >
                <TableCell className="py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-gray-700">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${tenant.namaLengkap}`} />
                      <AvatarFallback className="bg-[#242632] text-gray-300">
                        {tenant.namaLengkap.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-white group-hover:text-purple-400 transition-colors">{tenant.namaLengkap}</p>
                      <p className="text-xs text-gray-500">{tenant.user.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-[#242632] text-gray-300 border border-gray-700">
                    #{tenant.kamar.nomorKamar}
                  </span>
                </TableCell>
                <TableCell className="text-gray-400">{tenant.noTelepon}</TableCell>
                <TableCell className="text-gray-400">{new Date(tenant.tanggalCheckIn).toLocaleDateString('id-ID', { dateStyle: 'medium' })}</TableCell>
                <TableCell>
                  <StatusBadge status={tenant.statusSewa} />
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="p-2 hover:bg-[#242632] rounded-lg text-gray-400 hover:text-white transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-[#1A1B23] border-gray-800 text-gray-300">
                      <DropdownMenuLabel className="text-gray-500 text-xs">Aksi</DropdownMenuLabel>
                      <DropdownMenuItem className="hover:bg-[#242632] focus:bg-[#242632] cursor-pointer">
                        <FileText className="w-4 h-4 mr-2" /> Detail Kontrak
                      </DropdownMenuItem>
                      <DropdownMenuSeparator className="bg-gray-800" />
                      <DropdownMenuItem 
                        className="text-red-400 hover:bg-red-500/10 focus:bg-red-500/10 cursor-pointer"
                        onClick={() => handleArchive(tenant.id)}
                      >
                        <UserX className="w-4 h-4 mr-2" /> Non-aktifkan
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </motion.tr>
            ))}
            </AnimatePresence>
            {filteredTenants.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-12">
                  <div className="flex flex-col items-center justify-center text-gray-500">
                    <div className="h-12 w-12 rounded-full bg-[#1A1B23] border border-gray-800 flex items-center justify-center mb-3">
                      <Search className="w-6 h-6 text-gray-600" />
                    </div>
                    <p>Tidak ada data penghuni ditemukan</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
    </div>
  )
}