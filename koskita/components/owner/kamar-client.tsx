'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { FloatLabelInput } from '@/components/ui/float-label-input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from '@/components/ui/label'
import { Plus, Search, Filter, LayoutGrid, List } from 'lucide-react'
import { RoomCard } from '@/components/shared/room-card'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'
import { createRoom, deleteRoom } from '@/lib/actions/room.actions'
import { Kamar } from '@prisma/client'

type RoomWithPenghuni = Kamar & {
  penghuni?: { namaLengkap: string } | null
}

interface KamarClientProps {
  initialRooms: RoomWithPenghuni[]
  ownerId: string
}

export function KamarClient({ initialRooms, ownerId }: KamarClientProps) {
  const [rooms, setRooms] = useState<RoomWithPenghuni[]>(initialRooms)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('ALL')

  // Form State
  const [formData, setFormData] = useState({
    nomorKamar: '',
    tipe: 'AC',
    hargaSewa: '',
    fasilitas: ''
  })

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const result = await createRoom({
        nomorKamar: formData.nomorKamar,
        tipe: formData.tipe as 'AC' | 'NON_AC' | 'PREMIUM',
        hargaSewa: parseInt(formData.hargaSewa),
        fasilitas: formData.fasilitas.split(',').map(f => f.trim()).filter(f => f)
      }, ownerId)

      if (result.success && result.data) {
        toast.success('Kamar berhasil ditambahkan')
        setIsAddOpen(false)
        setFormData({ nomorKamar: '', tipe: 'AC', hargaSewa: '', fasilitas: '' })
        // Update local state
        setRooms([...rooms, result.data as RoomWithPenghuni])
      } else {
        toast.error(result.error || 'Gagal menambahkan kamar')
      }
    } catch (error) {
      toast.error('Terjadi kesalahan')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus kamar ini?')) return

    const result = await deleteRoom(id)
    if (result.success) {
      toast.success('Kamar berhasil dihapus')
      setRooms(rooms.filter(r => r.id !== id))
    } else {
      toast.error(result.error || 'Gagal menghapus kamar')
    }
  }

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.nomorKamar.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          room.tipe.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === 'ALL' || room.status === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-8 p-1 min-h-screen bg-[#0D0E14] text-white">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Manajemen Kamar
          </h1>
          <p className="text-gray-400 mt-1 text-sm">Kelola daftar kamar dan statusnya</p>
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white gap-2 shadow-lg shadow-purple-500/20 transition-all hover:-translate-y-0.5 border border-purple-500/50">
              <Plus className="w-4 h-4" /> Tambah Kamar
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#1A1B23] border-gray-800 text-white">
            <DialogHeader>
              <DialogTitle className="text-white">Tambah Kamar Baru</DialogTitle>
              <DialogDescription className="text-gray-400">
                Masukkan detail kamar baru yang akan disewakan.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Nomor Kamar</Label>
                <Input 
                  value={formData.nomorKamar}
                  onChange={(e) => setFormData({...formData, nomorKamar: e.target.value})}
                  required
                  className="bg-[#13141C] border-gray-700 text-white focus:border-purple-500"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Tipe Kamar</Label>
                <Select 
                  value={formData.tipe} 
                  onValueChange={(val) => setFormData({...formData, tipe: val})}
                >
                  <SelectTrigger className="bg-[#13141C] border-gray-700 text-white">
                    <SelectValue placeholder="Pilih tipe" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1A1B23] border-gray-700 text-white">
                    <SelectItem value="AC">Tipe AC</SelectItem>
                    <SelectItem value="NON_AC">Non AC</SelectItem>
                    <SelectItem value="PREMIUM">Premium</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Harga Sewa (per bulan)</Label>
                <Input 
                  type="number"
                  value={formData.hargaSewa}
                  onChange={(e) => setFormData({...formData, hargaSewa: e.target.value})}
                  required
                  className="bg-[#13141C] border-gray-700 text-white focus:border-purple-500"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Fasilitas (pisahkan dengan koma)</Label>
                <Input 
                  placeholder="Contoh: Kasur, Lemari, Meja"
                  value={formData.fasilitas}
                  onChange={(e) => setFormData({...formData, fasilitas: e.target.value})}
                  className="bg-[#13141C] border-gray-700 text-white focus:border-purple-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="ghost" onClick={() => setIsAddOpen(false)} className="text-gray-400 hover:text-white hover:bg-[#242632]">
                  Batal
                </Button>
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white" disabled={isLoading}>
                  {isLoading ? 'Menyimpan...' : 'Simpan Kamar'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 bg-[#1A1B23] p-4 rounded-2xl border border-gray-800">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input 
            placeholder="Cari nomor kamar..." 
            className="pl-10 bg-[#13141C] border-gray-800 text-gray-300 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 rounded-xl transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="w-full md:w-[200px]">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="bg-[#13141C] border-gray-800 text-gray-300 rounded-xl">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <SelectValue placeholder="Filter Status" />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-[#1A1B23] border-gray-800 text-gray-300">
              <SelectItem value="ALL" className="focus:bg-[#242632] focus:text-white">Semua Status</SelectItem>
              <SelectItem value="KOSONG" className="focus:bg-[#242632] focus:text-white">Kosong</SelectItem>
              <SelectItem value="TERISI" className="focus:bg-[#242632] focus:text-white">Terisi</SelectItem>
              <SelectItem value="MAINTENANCE" className="focus:bg-[#242632] focus:text-white">Maintenance</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-1 bg-[#13141C] p-1 rounded-xl border border-gray-800">
           <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg bg-[#242632] text-white hover:bg-[#242632]">
             <LayoutGrid className="w-4 h-4" />
           </Button>
           <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-gray-500 hover:text-white hover:bg-[#242632]">
             <List className="w-4 h-4" />
           </Button>
        </div>
      </div>

      {/* Room Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredRooms.map((room) => (
          <RoomCard 
            key={room.id}
            nomorKamar={room.nomorKamar}
            tipe={room.tipe}
            harga={room.hargaSewa}
            status={room.status}
            penghuniName={room.penghuni?.namaLengkap}
            onDelete={() => handleDelete(room.id)}
            onEdit={() => {
              // Implement edit logic here if needed
              toast.info('Fitur edit akan segera hadir')
            }}
          />
        ))}
      </div>

      {filteredRooms.length === 0 && (
        <div className="text-center py-20 text-gray-500 flex flex-col items-center bg-[#13141C]/50 rounded-3xl border border-dashed border-gray-800">
          <div className="w-16 h-16 bg-[#1A1B23] rounded-full flex items-center justify-center mb-4 border border-gray-800">
            <Search className="w-8 h-8 text-gray-600" />
          </div>
          <p className="text-lg font-medium text-gray-400">Tidak ada kamar yang ditemukan</p>
          <p className="text-sm text-gray-600 mt-1">Coba ubah filter atau kata kunci pencarian Anda</p>
        </div>
      )}
    </div>
  )
}