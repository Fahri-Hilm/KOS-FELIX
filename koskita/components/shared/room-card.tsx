import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/shared/status-badge'
import { Users, Wifi, Wind, MoreHorizontal, Edit, Trash } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface RoomCardProps {
  nomorKamar: string
  tipe: string
  harga: number
  status: 'KOSONG' | 'TERISI' | 'AKAN_KOSONG' | 'MAINTENANCE'
  penghuniName?: string
  onDetail?: () => void
  onEdit?: () => void
  onDelete?: () => void
}

export function RoomCard({ nomorKamar, tipe, harga, status, penghuniName, onDetail, onEdit, onDelete }: RoomCardProps) {
  return (
    <div className="group relative bg-[#1A1B23] border border-gray-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.1)]">
      {/* Header / Room Number */}
      <div className="h-32 bg-gradient-to-br from-[#242632] to-[#13141C] relative flex items-center justify-center group-hover:from-purple-900/20 group-hover:to-[#13141C] transition-all">
        <div className="absolute top-4 right-4 z-10">
          <StatusBadge status={status} className="bg-[#0D0E14]/80 backdrop-blur-sm border border-gray-700 text-white" />
        </div>
        
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Kamar</p>
          <h3 className="text-4xl font-bold text-white tracking-tight group-hover:scale-110 transition-transform duration-300">
            {nomorKamar}
          </h3>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-5">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs text-gray-500 mb-1">Tipe Kamar</p>
            <p className="font-medium text-white">{tipe}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 mb-1">Harga/Bulan</p>
            <p className="font-bold text-purple-400">
              Rp {harga.toLocaleString('id-ID')}
            </p>
          </div>
        </div>

        {penghuniName ? (
          <div className="bg-[#0D0E14] border border-gray-800 p-3 rounded-xl flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-xs">
              {penghuniName.substring(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500">Penghuni</p>
              <p className="text-sm font-medium text-white truncate">
                {penghuniName}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-[#0D0E14] border border-dashed border-gray-800 p-3 rounded-xl flex items-center justify-center gap-2 text-gray-500">
            <Users className="w-4 h-4" />
            <span className="text-sm">Belum ada penghuni</span>
          </div>
        )}

        <div className="flex items-center gap-2 pt-2 border-t border-gray-800">
          <Button 
            variant="ghost" 
            className="flex-1 bg-[#242632] hover:bg-purple-500 hover:text-white text-gray-300 border border-gray-700 hover:border-purple-500 transition-all rounded-lg h-9 text-xs"
            onClick={onDetail}
          >
            Detail
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg border border-gray-700 text-gray-400 hover:text-white hover:bg-[#242632]">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-[#1A1B23] border-gray-800 text-gray-300">
              <DropdownMenuItem onClick={onEdit} className="hover:bg-[#242632] hover:text-white cursor-pointer">
                <Edit className="w-4 h-4 mr-2" /> Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onDelete} className="hover:bg-red-900/20 hover:text-red-400 text-red-500 cursor-pointer">
                <Trash className="w-4 h-4 mr-2" /> Hapus
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}