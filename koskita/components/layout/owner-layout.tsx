'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  Users, 
  BedDouble, 
  Wallet, 
  MessageSquare, 
  LogOut, 
  Menu,
  X,
  Settings
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { signOut } from 'next-auth/react'
import { cn } from '@/lib/utils'

import { NotificationBell } from '@/components/layout/notification-bell'

interface OwnerLayoutProps {
  children: React.ReactNode
}

export function OwnerLayout({ children }: OwnerLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const pathname = usePathname()

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/owner/dashboard' },
    { icon: BedDouble, label: 'Kamar', href: '/owner/kamar' },
    { icon: Users, label: 'Penghuni', href: '/owner/penghuni' },
    { icon: Wallet, label: 'Keuangan', href: '/owner/pembayaran' },
    { icon: MessageSquare, label: 'Pengaduan', href: '/owner/pengaduan' },
  ]

  return (
    <div className="min-h-screen bg-[#0D0E14] flex font-sans text-white selection:bg-purple-500/30">
      {/* Sidebar */}
      <motion.aside
        initial={{ width: 280 }}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-[#13141C] border-r border-gray-800 fixed h-full z-20 hidden md:flex flex-col"
      >
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                D
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Dclerrkost<span className="text-purple-500">.</span></span>
            </div>
          ) : (
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold mx-auto">
              D
            </div>
          )}
          <button
            className="text-gray-400 hover:text-white transition-colors"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {menuItems.map((item) => {
            const isActive = pathname.startsWith(item.href)
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    "flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group relative overflow-hidden",
                    isActive 
                      ? "bg-[#1A1B23] text-white border border-gray-700 shadow-[0_0_20px_rgba(139,92,246,0.1)]" 
                      : "text-gray-400 hover:bg-[#1A1B23]/50 hover:text-white"
                  )}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-purple-500 rounded-l-xl"></div>
                  )}
                  <item.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-purple-500" : "group-hover:text-gray-300")} />
                  {isSidebarOpen && <span className="font-medium text-sm">{item.label}</span>}
                </div>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-gray-800 space-y-2">
          <button
            className={cn(
              "w-full flex items-center gap-3 text-gray-400 hover:text-white hover:bg-[#1A1B23] px-4 py-3 rounded-xl transition-all",
              !isSidebarOpen && "justify-center px-0"
            )}
          >
            <Settings className="w-5 h-5" />
            {isSidebarOpen && <span className="text-sm font-medium">Pengaturan</span>}
          </button>
          
          <button
            className={cn(
              "w-full flex items-center gap-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 px-4 py-3 rounded-xl transition-all",
              !isSidebarOpen && "justify-center px-0"
            )}
            onClick={() => signOut({ callbackUrl: '/login' })}
          >
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span className="text-sm font-medium">Keluar</span>}
          </button>
        </div>
      </motion.aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-[#13141C] border-b border-gray-800 z-20 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
            D
          </div>
          <span className="text-xl font-bold text-white">Dclerrkost</span>
        </div>
        <div className="flex items-center gap-3">
          <NotificationBell />
          <Button variant="ghost" size="icon" className="text-white">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main 
        className={cn(
          "flex-1 p-6 md:p-8 mt-16 md:mt-0 transition-all duration-300",
          isSidebarOpen ? "md:ml-[280px]" : "md:ml-[80px]"
        )}
      >
        {children}
      </main>
    </div>
  )
}