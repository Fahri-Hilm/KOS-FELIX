'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Search, Filter, CheckCircle, Clock, MessageSquare, Eye } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { StatusBadge } from '@/components/shared/status-badge'
import { toast } from 'sonner'
import { updateComplaintStatus } from '@/lib/actions/complaint.actions'
import { Pengaduan } from '@prisma/client'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import Image from 'next/image'

type ComplaintWithRelations = Pengaduan & {
  penghuni: {
    namaLengkap: string
    kamar: { nomorKamar: string }
  }
}

interface PengaduanClientProps {
  initialComplaints: ComplaintWithRelations[]
}

export function PengaduanClient({ initialComplaints }: PengaduanClientProps) {
  const [complaints, setComplaints] = useState<ComplaintWithRelations[]>(initialComplaints)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('ALL')
  const [selectedComplaint, setSelectedComplaint] = useState<ComplaintWithRelations | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  const handleStatusUpdate = async (id: string, status: 'DIPROSES' | 'SELESAI') => {
    const result = await updateComplaintStatus(id, status)
    if (result.success) {
      toast.success(`Status pengaduan diperbarui menjadi ${status}`)
      setComplaints(complaints.map(c => c.id === id ? { ...c, status } : c))
      if (selectedComplaint?.id === id) {
        setSelectedComplaint(prev => prev ? { ...prev, status } : null)
      }
    } else {
      toast.error(result.error || 'Gagal mengupdate status')
    }
  }

  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch = complaint.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          complaint.penghuni.namaLengkap.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          complaint.penghuni.kamar.nomorKamar.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === 'ALL' || complaint.status === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-[#0D0E14] text-white font-sans selection:bg-purple-500/30 -m-8 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-medium text-white">Daftar Pengaduan</h2>
          <p className="text-gray-500 text-sm mt-1">Kelola laporan dan keluhan penghuni</p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 bg-[#1A1B23] p-4 rounded-2xl border border-gray-800">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input 
              placeholder="Cari judul, nama, atau kamar..." 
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
                <SelectItem value="BARU" className="focus:bg-[#242632] focus:text-white">Baru</SelectItem>
                <SelectItem value="DIPROSES" className="focus:bg-[#242632] focus:text-white">Diproses</SelectItem>
                <SelectItem value="SELESAI" className="focus:bg-[#242632] focus:text-white">Selesai</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredComplaints.map((complaint) => (
            <Card key={complaint.id} className="bg-[#1A1B23] border-gray-800 hover:border-gray-700 transition-all hover:shadow-lg hover:shadow-purple-900/10">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start mb-2">
                  <StatusBadge status={complaint.status} />
                  <span className="text-xs text-gray-500">
                    {new Date(complaint.createdAt).toLocaleDateString('id-ID')}
                  </span>
                </div>
                <CardTitle className="text-lg font-medium text-white line-clamp-1">
                  {complaint.judul}
                </CardTitle>
                <CardDescription className="line-clamp-2 text-gray-400">
                  {complaint.deskripsi}
                </CardDescription>
              </CardHeader>
              <CardContent className="pb-3">
                <div className="flex items-center gap-3 pt-3 border-t border-gray-800">
                  <Avatar className="h-8 w-8 bg-[#242632] text-purple-400 border border-gray-700">
                    <AvatarFallback>{complaint.penghuni.namaLengkap.substring(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-white">{complaint.penghuni.namaLengkap}</p>
                    <p className="text-xs text-gray-500">Kamar #{complaint.penghuni.kamar.nomorKamar}</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-0 gap-2 flex-col">
                <Button 
                  variant="ghost" 
                  className="w-full text-gray-400 hover:text-white hover:bg-[#242632]"
                  onClick={() => {
                    setSelectedComplaint(complaint)
                    setIsDetailOpen(true)
                  }}
                >
                  <Eye className="w-4 h-4 mr-2" /> Lihat Detail & Foto
                </Button>
                
                {complaint.status === 'BARU' && (
                  <Button 
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                    onClick={() => handleStatusUpdate(complaint.id, 'DIPROSES')}
                  >
                    <Clock className="w-4 h-4 mr-2" /> Proses
                  </Button>
                )}
                {complaint.status === 'DIPROSES' && (
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => handleStatusUpdate(complaint.id, 'SELESAI')}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" /> Selesai
                  </Button>
                )}
                {complaint.status === 'SELESAI' && (
                  <Button variant="ghost" className="w-full text-green-500 bg-green-500/10 hover:bg-green-500/20 cursor-default">
                    <CheckCircle className="w-4 h-4 mr-2" /> Sudah Selesai
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
          {filteredComplaints.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-500">
              Tidak ada pengaduan yang ditemukan.
            </div>
          )}
        </div>

        {/* Dialog */}
        <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
          <DialogContent className="bg-[#1A1B23] border-gray-800 text-white max-w-md">
            <DialogHeader>
              <DialogTitle className="text-white">Detail Pengaduan</DialogTitle>
              <DialogDescription className="text-gray-400">
                Informasi lengkap laporan penghuni.
              </DialogDescription>
            </DialogHeader>
            
            {selectedComplaint && (
              <div className="space-y-4 mt-4">
                <div className="aspect-video relative bg-[#13141C] rounded-xl border border-gray-800 overflow-hidden flex items-center justify-center">
                  {selectedComplaint.fotoURL ? (
                    <Image 
                      src={selectedComplaint.fotoURL} 
                      alt="Foto Bukti" 
                      fill
                      className="object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center text-gray-500">
                      <MessageSquare className="w-8 h-8 mb-2 opacity-50" />
                      <span className="text-sm">Tidak ada foto lampiran</span>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="font-medium text-lg text-white">{selectedComplaint.judul}</h3>
                  <p className="text-gray-400 text-sm mt-1">{selectedComplaint.deskripsi}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm bg-[#13141C] p-3 rounded-xl border border-gray-800">
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Penghuni</p>
                    <p className="font-medium text-white">{selectedComplaint.penghuni.namaLengkap}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Kamar</p>
                    <p className="font-medium text-white">#{selectedComplaint.penghuni.kamar.nomorKamar}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Tanggal</p>
                    <p className="font-medium text-white">{new Date(selectedComplaint.createdAt).toLocaleDateString('id-ID')}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Status</p>
                    <StatusBadge status={selectedComplaint.status} />
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  {selectedComplaint.status === 'BARU' && (
                    <Button 
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                      onClick={() => handleStatusUpdate(selectedComplaint.id, 'DIPROSES')}
                    >
                      <Clock className="w-4 h-4 mr-2" /> Proses Sekarang
                    </Button>
                  )}
                  {selectedComplaint.status === 'DIPROSES' && (
                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => handleStatusUpdate(selectedComplaint.id, 'SELESAI')}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" /> Tandai Selesai
                    </Button>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}