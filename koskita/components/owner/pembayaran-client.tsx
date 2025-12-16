'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Search, Filter, CheckCircle, XCircle, Eye } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { StatusBadge } from '@/components/shared/status-badge'
import { toast } from 'sonner'
import { verifyPayment } from '@/lib/actions/payment.actions'
import { Pembayaran } from '@prisma/client'
import Image from 'next/image'

type PaymentWithRelations = Pembayaran & {
  penghuni: {
    namaLengkap: string
    kamar: { nomorKamar: string }
  }
}

interface PembayaranClientProps {
  initialPayments: PaymentWithRelations[]
}

export function PembayaranClient({ initialPayments }: PembayaranClientProps) {
  const [payments, setPayments] = useState<PaymentWithRelations[]>(initialPayments)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('ALL')
  const [selectedPayment, setSelectedPayment] = useState<PaymentWithRelations | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  const handleVerify = async (id: string, status: 'DIVERIFIKASI' | 'DITOLAK') => {
    const result = await verifyPayment(id, status)
    if (result.success) {
      toast.success(`Pembayaran berhasil ${status === 'DIVERIFIKASI' ? 'diverifikasi' : 'ditolak'}`)
      setPayments(payments.map(p => p.id === id ? { ...p, status } : p))
      setIsDetailOpen(false)
    } else {
      toast.error(result.error || 'Gagal memverifikasi pembayaran')
    }
  }

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.penghuni.namaLengkap.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          payment.penghuni.kamar.nomorKamar.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === 'ALL' || payment.status === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-[#0D0E14] text-white font-sans selection:bg-purple-500/30 -m-8 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-medium text-white">Riwayat Pembayaran</h2>
          <p className="text-gray-500 text-sm mt-1">Verifikasi dan pantau pembayaran sewa</p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 bg-[#1A1B23] p-4 rounded-2xl border border-gray-800">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input 
              placeholder="Cari nama atau nomor kamar..." 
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
                <SelectItem value="PENDING" className="focus:bg-[#242632] focus:text-white">Pending</SelectItem>
                <SelectItem value="DIVERIFIKASI" className="focus:bg-[#242632] focus:text-white">Diverifikasi</SelectItem>
                <SelectItem value="DITOLAK" className="focus:bg-[#242632] focus:text-white">Ditolak</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-[#1A1B23] rounded-2xl border border-gray-800 overflow-hidden">
          <Table>
            <TableHeader className="bg-[#13141C] border-b border-gray-800">
              <TableRow className="border-gray-800 hover:bg-transparent">
                <TableHead className="text-gray-400 font-medium">Tanggal</TableHead>
                <TableHead className="text-gray-400 font-medium">Penghuni</TableHead>
                <TableHead className="text-gray-400 font-medium">Kamar</TableHead>
                <TableHead className="text-gray-400 font-medium">Bulan Sewa</TableHead>
                <TableHead className="text-gray-400 font-medium">Jumlah</TableHead>
                <TableHead className="text-gray-400 font-medium">Status</TableHead>
                <TableHead className="text-right text-gray-400 font-medium">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPayments.map((payment) => (
                <TableRow key={payment.id} className="border-gray-800 hover:bg-[#242632]/50 transition-colors">
                  <TableCell className="text-gray-400">{new Date(payment.createdAt).toLocaleDateString('id-ID')}</TableCell>
                  <TableCell className="font-medium text-white">{payment.penghuni.namaLengkap}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-[#242632] text-gray-300 border border-gray-700">
                      #{payment.penghuni.kamar.nomorKamar}
                    </span>
                  </TableCell>
                  <TableCell className="text-gray-400">{new Date(payment.bulan).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</TableCell>
                  <TableCell className="text-white font-medium">Rp {payment.jumlah.toLocaleString('id-ID')}</TableCell>
                  <TableCell>
                    <StatusBadge status={payment.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-gray-400 hover:text-white hover:bg-[#242632]"
                      onClick={() => {
                        setSelectedPayment(payment)
                        setIsDetailOpen(true)
                      }}
                    >
                      <Eye className="w-4 h-4 mr-2" /> Detail
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {filteredPayments.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12">
                    <div className="flex flex-col items-center justify-center text-gray-500">
                      <div className="h-12 w-12 rounded-full bg-[#1A1B23] border border-gray-800 flex items-center justify-center mb-3">
                        <Search className="w-6 h-6 text-gray-600" />
                      </div>
                      <p>Tidak ada data pembayaran.</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Dialog */}
        <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
          <DialogContent className="bg-[#1A1B23] border-gray-800 text-white max-w-md">
            <DialogHeader>
              <DialogTitle className="text-white">Detail Pembayaran</DialogTitle>
              <DialogDescription className="text-gray-400">
                Verifikasi bukti transfer pembayaran.
              </DialogDescription>
            </DialogHeader>
            
            {selectedPayment && (
              <div className="space-y-4 mt-4">
                <div className="aspect-video relative bg-[#13141C] rounded-xl border border-gray-800 overflow-hidden flex items-center justify-center">
                  {selectedPayment.buktiURL ? (
                    <Image 
                      src={selectedPayment.buktiURL} 
                      alt="Bukti Transfer" 
                      fill
                      className="object-contain"
                    />
                  ) : (
                    <span className="text-gray-500">Tidak ada bukti transfer</span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Penghuni</p>
                    <p className="font-medium text-white">{selectedPayment.penghuni.namaLengkap}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Kamar</p>
                    <p className="font-medium text-white">#{selectedPayment.penghuni.kamar.nomorKamar}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Jumlah</p>
                    <p className="font-medium text-white">Rp {selectedPayment.jumlah.toLocaleString('id-ID')}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Tanggal Upload</p>
                    <p className="font-medium text-white">{new Date(selectedPayment.createdAt).toLocaleDateString('id-ID')}</p>
                  </div>
                </div>

                {selectedPayment.status === 'PENDING' && (
                  <div className="flex gap-3 pt-4">
                    <Button 
                      variant="outline" 
                      className="flex-1 border-red-500/20 text-red-400 hover:bg-red-500/10 hover:text-red-300 bg-transparent"
                      onClick={() => handleVerify(selectedPayment.id, 'DITOLAK')}
                    >
                      <XCircle className="w-4 h-4 mr-2" /> Tolak
                    </Button>
                    <Button 
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white border-0"
                      onClick={() => handleVerify(selectedPayment.id, 'DIVERIFIKASI')}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" /> Verifikasi
                    </Button>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}