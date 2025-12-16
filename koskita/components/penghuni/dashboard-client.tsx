'use client'

import React from 'react'
import { 
  Home, 
  Bell, 
  CheckCircle2, 
  Calendar, 
  Megaphone, 
  Lightbulb, 
  Wrench, 
  FileText, 
  MessageCircle, 
  Key,
  Receipt,
  FileSpreadsheet,
  LogOut,
  Sparkles,
  Zap,
  CreditCard,
  Menu,
  User,
  Droplets,
  Wifi,
  Trash2,
  ShoppingBag,
  Power,
  Moon
} from 'lucide-react'
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer 
} from 'recharts'
import { Penghuni, Kamar, Pembayaran } from '@prisma/client'
import { format } from 'date-fns'
import { id } from 'date-fns/locale'
import Link from 'next/link'
import { signOut } from 'next-auth/react'
import { ModeToggle } from '@/components/mode-toggle'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

type TenantWithRelations = Penghuni & {
  kamar: Kamar | null
  pembayaran: Pembayaran[]
}

interface DashboardClientProps {
  tenant: TenantWithRelations
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

const QuickLinkButton = ({ icon, label, href, color = "cyan", compact = false }: { icon: React.ReactNode, label: string, href?: string, color?: string, compact?: boolean }) => {
  const colorClasses = {
    cyan: "bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white shadow-cyan-500/20",
    purple: "bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white shadow-purple-500/20",
    pink: "bg-pink-500/10 text-pink-400 group-hover:bg-pink-500 group-hover:text-white shadow-pink-500/20",
    orange: "bg-orange-500/10 text-orange-400 group-hover:bg-orange-500 group-hover:text-white shadow-orange-500/20",
  }

  const Content = () => (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`flex flex-col items-center group cursor-pointer gap-2 ${compact ? 'min-w-[70px]' : 'gap-3'}`}
    >
      <div className={`${compact ? 'w-14 h-14 rounded-2xl' : 'w-16 h-16 rounded-2xl'} flex items-center justify-center transition-all duration-300 shadow-lg border border-gray-800 ${colorClasses[color as keyof typeof colorClasses] || colorClasses.cyan}`}>
        {React.cloneElement(icon as React.ReactElement, { className: compact ? "w-6 h-6" : "w-7 h-7" })}
      </div>
      <span className={`${compact ? 'text-[10px]' : 'text-xs'} font-medium text-center text-gray-400 group-hover:text-white transition-colors whitespace-nowrap`}>{label}</span>
    </motion.div>
  )

  if (href) {
    return <Link href={href}><Content /></Link>
  }
  return <button><Content /></button>
}

const SmartSpaceWidget = ({ tenant }: { tenant: TenantWithRelations }) => {
  const leaseData = [
    { name: 'Used', value: 75 },
    { name: 'Remaining', value: 25 },
  ];
  const COLORS = ['#8B5CF6', '#1F2937'];

  return (
    <div className="bg-[#1A1B23] border border-gray-800 rounded-3xl p-6 relative overflow-hidden group hover:border-gray-700 transition-colors duration-500">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Smart Space</h2>
          <p className="text-gray-400 text-sm">Room {tenant.kamar?.nomorKamar}</p>
        </div>
        <div className="bg-purple-500/10 p-2 rounded-xl border border-purple-500/20 animate-pulse">
          <Wifi className="w-5 h-5 text-purple-500" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 relative z-10 mb-6">
        <div className="bg-[#13141C] rounded-2xl p-3 border border-gray-800 flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 mb-2 relative">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={leaseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={25}
                  outerRadius={32}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                  stroke="none"
                >
                  {leaseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">75%</span>
            </div>
          </div>
          <span className="text-[10px] text-gray-400">Lease Time</span>
        </div>

        <div className="space-y-2">
           <button className="w-full bg-[#13141C] hover:bg-[#242632] border border-gray-800 rounded-xl p-2 flex items-center gap-2 transition-colors group/btn">
              <div className="p-1.5 rounded-lg bg-green-500/10 text-green-500 group-hover/btn:bg-green-500 group-hover/btn:text-white transition-colors">
                <Power className="w-3 h-3" />
              </div>
              <span className="text-[10px] font-medium text-gray-300">Active</span>
           </button>
           <button className="w-full bg-[#13141C] hover:bg-[#242632] border border-gray-800 rounded-xl p-2 flex items-center gap-2 transition-colors group/btn">
              <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-500 group-hover/btn:bg-blue-500 group-hover/btn:text-white transition-colors">
                <Moon className="w-3 h-3" />
              </div>
              <span className="text-[10px] font-medium text-gray-300">Sleep Mode</span>
           </button>
        </div>
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-400 text-xs">Monthly Rent</span>
          <span className="text-white font-bold text-sm">Rp {tenant.kamar?.hargaSewa.toLocaleString('id-ID')}</span>
        </div>
        <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
          <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-[75%] h-full rounded-full" />
        </div>
        <p className="text-[10px] text-gray-500 mt-2 text-right">Next payment in 5 days</p>
      </div>
    </div>
  )
}

const ServiceHub = () => {
  const services = [
    { icon: Droplets, label: 'Galon', price: 'Rp 20k', color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { icon: Sparkles, label: 'Laundry', price: 'Rp 6k/kg', color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { icon: Trash2, label: 'Cleaning', price: 'Rp 35k', color: 'text-green-400', bg: 'bg-green-500/10' },
    { icon: ShoppingBag, label: 'Mart', price: '24/7', color: 'text-orange-400', bg: 'bg-orange-500/10' },
  ]

  return (
    <div className="bg-[#1A1B23] border border-gray-800 rounded-3xl p-6 h-full">
      <h3 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-purple-500" />
        Service Hub
      </h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        {services.map((service, idx) => (
          <button key={idx} className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#13141C] border border-gray-800 hover:border-gray-700 hover:bg-[#1F212E] transition-all group">
            <div className={`p-3 rounded-xl ${service.bg} ${service.color} mb-3 group-hover:scale-110 transition-transform`}>
              <service.icon className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium text-white mb-0.5">{service.label}</span>
            <span className="text-[10px] text-gray-500">{service.price}</span>
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/20 text-center">
        <p className="text-xs text-purple-300 mb-2">Butuh bantuan lain?</p>
        <button className="text-sm font-bold text-white hover:text-purple-300 transition-colors">
          Chat Admin →
        </button>
      </div>
    </div>
  )
}

export function DashboardClient({ tenant }: DashboardClientProps) {
  const currentDate = new Date()
  const currentMonthPayment = tenant.pembayaran.find(p => 
    new Date(p.bulan).getMonth() === currentDate.getMonth() &&
    new Date(p.bulan).getFullYear() === currentDate.getFullYear()
  )

  const isPaid = currentMonthPayment?.status === 'LUNAS' || currentMonthPayment?.status === 'DIVERIFIKASI'
  const lastPayment = tenant.pembayaran
    .filter(p => p.status === 'LUNAS' || p.status === 'DIVERIFIKASI')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0]

  return (
    <div className="min-h-screen bg-[#0D0E14] text-white relative overflow-hidden font-sans selection:bg-purple-500/30 pb-20 md:pb-0">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        {/* Header */}
        <motion.header 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex justify-between items-center mb-8 md:mb-12"
        >
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-2 md:p-2.5 rounded-xl shadow-lg shadow-purple-500/20">
              <Home className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" />
            </div>
            <span className="text-xl md:text-2xl font-bold tracking-tight text-white">
              KosKita<span className="text-purple-500">.</span>
            </span>
          </div>
          
          {/* Desktop Header Actions */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${tenant.namaLengkap}&backgroundColor=b6e3f4`}
                  alt="Profile" 
                  className="w-10 h-10 rounded-full border-2 border-[#242632]"
                />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0D0E14]"></div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm text-white leading-none">{tenant.namaLengkap.split(' ')[0]}</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider font-medium">Penghuni</span>
              </div>
            </div>
            
            <div className="h-8 w-[1px] bg-gray-800 mx-2" />
            
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon"
                className="rounded-full hover:bg-[#1A1B23] text-gray-400 hover:text-white relative"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0D0E14]"></span>
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => signOut({ callbackUrl: '/login' })}
                className="rounded-full hover:bg-red-500/10 text-gray-400 hover:text-red-400"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Mobile Header Actions */}
          <div className="flex md:hidden items-center gap-3">
            <Button variant="ghost" size="icon" className="rounded-full text-slate-400 hover:text-white relative">
              <Bell className="w-6 h-6" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0B0F17]"></span>
            </Button>
            
            <Sheet>
              <SheetTrigger asChild>
                <div className="w-9 h-9 rounded-full p-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 cursor-pointer">
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${tenant.namaLengkap}&backgroundColor=b6e3f4`}
                    alt="Profile" 
                    className="w-full h-full object-cover rounded-full border-2 border-[#0B0F17]"
                  />
                </div>
              </SheetTrigger>
              <SheetContent side="right" className="bg-[#0B0F17] border-white/10 text-white">
                <div className="flex flex-col gap-6 mt-8">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-r from-indigo-500 to-purple-500">
                      <img 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${tenant.namaLengkap}&backgroundColor=b6e3f4`}
                        alt="Profile" 
                        className="w-full h-full object-cover rounded-full border-2 border-[#0B0F17]"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{tenant.namaLengkap}</h3>
                      <p className="text-slate-400 text-sm">Kamar {tenant.kamar?.nomorKamar}</p>
                    </div>
                  </div>
                  
                  <div className="h-[1px] bg-white/10" />
                  
                  <div className="flex flex-col gap-2">
                    <Button variant="ghost" className="justify-start gap-3 text-slate-300 hover:text-white hover:bg-white/5">
                      <User className="w-5 h-5" /> Profile
                    </Button>
                    <Button variant="ghost" className="justify-start gap-3 text-slate-300 hover:text-white hover:bg-white/5">
                      <Bell className="w-5 h-5" /> Notifications
                    </Button>
                    <div className="flex items-center justify-between px-4 py-2">
                      <span className="text-sm text-slate-300">Theme</span>
                      <ModeToggle />
                    </div>
                  </div>

                  <div className="mt-auto">
                    <Button 
                      variant="destructive" 
                      className="w-full gap-2"
                      onClick={() => signOut({ callbackUrl: '/login' })}
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </motion.header>

        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 md:mb-10"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-[10px] md:text-xs font-bold border border-purple-500/20 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> WELCOME HOME
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-2 md:mb-3 tracking-tight text-white">
            Hi, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">{tenant.namaLengkap.split(' ')[0]}</span>! 👋
          </h1>
          <p className="text-gray-400 text-sm md:text-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Kamar {tenant.kamar?.nomorKamar || '-'} • KosKita Residence
          </p>
        </motion.div>

        {/* Mobile Quick Actions (Horizontal Scroll) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:hidden mb-8 -mx-4 px-4 overflow-x-auto flex gap-4 pb-4 snap-x hide-scrollbar"
        >
          <QuickLinkButton icon={<Wrench />} label="Fix It" href="/penghuni/pengaduan" color="orange" compact />
          <QuickLinkButton icon={<Receipt />} label="Bills" href="/penghuni/pembayaran" color="cyan" compact />
          <QuickLinkButton icon={<MessageCircle />} label="Chat" color="purple" compact />
          <QuickLinkButton icon={<FileSpreadsheet />} label="Rules" color="pink" compact />
          <QuickLinkButton icon={<Key />} label="Access" color="cyan" compact />
          <QuickLinkButton icon={<FileText />} label="History" href="/penghuni/pembayaran" color="orange" compact />
        </motion.div>

        {/* Main Grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12"
        >
          
          {/* Column 1: Room Status & Payment - Spans 4 cols */}
          <motion.div variants={item} className="lg:col-span-4 flex flex-col gap-6 order-2 md:order-1">
            
            {/* Payment Card (Priority on Mobile) */}
            <div className={`rounded-3xl p-6 relative overflow-hidden ${isPaid ? 'bg-[#1A1B23] border border-green-500/20' : 'bg-[#1A1B23] border border-purple-500/20'}`}>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-xl ${isPaid ? 'bg-green-500/10' : 'bg-purple-500/10'}`}>
                    <CreditCard className={`w-5 h-5 ${isPaid ? 'text-green-500' : 'text-purple-500'}`} />
                  </div>
                  <span className="font-bold text-lg text-white">Payment Status</span>
                </div>
                
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Current Bill</p>
                    <p className="text-2xl font-bold text-white">
                      {isPaid ? 'Paid ✨' : `Rp ${tenant.kamar?.hargaSewa.toLocaleString('id-ID')}`}
                    </p>
                  </div>
                  {!isPaid && (
                    <div className="text-right">
                      <p className="text-gray-400 text-xs">Due in</p>
                      <p className="font-bold text-white">5 Days</p>
                    </div>
                  )}
                </div>

                <Link href="/penghuni/pembayaran" className="block">
                  <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all transform active:scale-95 ${isPaid ? 'bg-green-500/10 hover:bg-green-500/20 text-green-500 border border-green-500/20' : 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-500/20'}`}>
                    {isPaid ? 'View History' : 'Pay Now'}
                  </button>
                </Link>
              </div>
              
              {/* Decorative circles */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl" />
            </div>

            {/* Room Status Card */}
            <SmartSpaceWidget tenant={tenant} />
          </motion.div>

          {/* Column 2: Feed & Updates - Spans 5 cols */}
          <motion.div variants={item} className="lg:col-span-5 flex flex-col gap-6 order-3 md:order-2">
            <div className="bg-[#1A1B23] border border-gray-800 rounded-3xl p-6 h-full relative overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2 text-white">
                  <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  What's Poppin'
                </h2>
                <span className="text-xs font-medium text-gray-400 bg-[#13141C] px-2 py-1 rounded-lg border border-gray-800">Updates</span>
              </div>

              <div className="space-y-4">
                {/* Announcement 1 */}
                <div className="bg-[#13141C] hover:bg-[#242632] transition-colors p-4 rounded-2xl border border-gray-800 group cursor-pointer">
                  <div className="flex gap-4">
                    <div className="mt-1 bg-blue-500/10 p-2 rounded-xl h-fit">
                      <Megaphone className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors">Maintenance Day</h4>
                        <span className="text-[10px] text-gray-500">2h ago</span>
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        Cleaning crew will be in the hallway this Saturday at <span className="text-blue-400 font-medium">9 AM</span>. Keep it clear! 🧹
                      </p>
                    </div>
                  </div>
                </div>

                {/* Announcement 2 */}
                <div className="bg-[#13141C] hover:bg-[#242632] transition-colors p-4 rounded-2xl border border-gray-800 group cursor-pointer">
                  <div className="flex gap-4">
                    <div className="mt-1 bg-purple-500/10 p-2 rounded-xl h-fit">
                      <Lightbulb className="w-5 h-5 text-purple-500" />
                    </div>
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-white group-hover:text-purple-400 transition-colors">New WiFi Speed 🚀</h4>
                        <span className="text-[10px] text-gray-500">1d ago</span>
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        We upgraded the internet! New password is <span className="bg-[#1A1B23] px-1.5 py-0.5 rounded text-white font-mono text-xs border border-gray-700">koskita2024</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Announcement 3 */}
                <div className="bg-[#13141C] hover:bg-[#242632] transition-colors p-4 rounded-2xl border border-gray-800 group cursor-pointer">
                  <div className="flex gap-4">
                    <div className="mt-1 bg-pink-500/10 p-2 rounded-xl h-fit">
                      <Calendar className="w-5 h-5 text-pink-500" />
                    </div>
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-white group-hover:text-pink-400 transition-colors">Community Event</h4>
                        <span className="text-[10px] text-gray-500">3d ago</span>
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        BBQ night at the rooftop this Friday! Bring your own drinks 🍢
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Column 3: Quick Actions (Desktop Only) - Spans 3 cols */}
          <motion.div variants={item} className="hidden md:block lg:col-span-3 order-1 md:order-3">
            <ServiceHub />
          </motion.div>

        </motion.div>

        {/* Footer */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center gap-8 text-slate-500 text-xs pb-8"
        >
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Help</a>
        </motion.footer>

      </div>
    </div>
  )
}
