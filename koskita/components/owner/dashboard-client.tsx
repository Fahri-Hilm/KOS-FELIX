'use client'

import React from 'react'
import { 
  Clock, 
  Filter, 
  ChevronDown, 
  Link as LinkIcon, 
  Share2, 
  Maximize2, 
  RefreshCw, 
  Plus, 
  MoreHorizontal, 
  Timer, 
  Search, 
  Bell, 
  Settings, 
  ShieldCheck, 
  Wallet, 
  Key, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight,
  BedDouble,
  Users,
  Zap,
  MessageSquare
} from 'lucide-react'
import { 
  AreaChart, 
  Area, 
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  CartesianGrid,
  Legend
} from 'recharts'
import { motion } from 'framer-motion'

interface DashboardStats {
  totalRooms: number
  emptyRooms: number
  activeTenants: number
  revenue: number
  pendingComplaints: number
  revenueChartData: { name: string; total: number }[]
  roomStatusData: { name: string; value: number }[]
}

interface DashboardClientProps {
  stats: DashboardStats
}

import { NotificationBell } from '@/components/layout/notification-bell'

// --- Components ---

const Header = () => {
  return (
    <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin&backgroundColor=b6e3f4" 
              alt="Admin" 
              className="w-10 h-10 rounded-full border-2 border-[#242632]"
            />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0D0E14]"></div>
          </div>
          <div>
            <div className="flex items-center gap-2">
               <span className="text-gray-500 text-xs">@admin_kos</span>
               <span className="bg-[#1A1B23] text-gray-300 text-[10px] px-1.5 rounded border border-gray-700">PRO</span>
            </div>
            <h2 className="text-white font-semibold text-sm">Owner Dashboard</h2>
          </div>
        </div>
        
        <button className="ml-4 hidden md:flex items-center gap-2 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 px-4 py-2 rounded-xl text-sm font-medium transition-all border border-purple-500/20">
          <span>+ Tambah Kamar</span>
        </button>
      </div>

      <div className="flex items-center gap-4 w-full md:w-auto">
        <div className="relative flex-1 md:w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Cari penghuni atau kamar..." 
            className="w-full bg-[#13141C] border border-gray-800 text-gray-300 text-sm rounded-full py-2.5 pl-10 pr-4 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all"
          />
          <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 text-xs border border-gray-700 px-1.5 rounded">⌘K</span>
        </div>
        
        <NotificationBell />
        
        <button className="p-2.5 rounded-full border border-gray-800 hover:bg-[#1A1B23] text-gray-400 hover:text-white transition-colors hidden sm:block">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  )
}



const StatCard = ({ data }: { data: any }) => {
  return (
    <div className="relative bg-[#1A1B23]/50 border border-gray-800 rounded-2xl p-5 hover:border-gray-700 transition-all duration-300 group overflow-hidden h-full flex flex-col justify-between">
      {/* Gradient Glow Effect */}
      <div 
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[50px] opacity-20 transition-opacity group-hover:opacity-30 pointer-events-none"
        style={{ backgroundColor: data.chartColor }}
      ></div>

      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#242632]/50 border border-gray-700 flex items-center justify-center">
             <div className="w-4 h-4 rounded-full" style={{ backgroundColor: data.chartColor }}></div>
          </div>
          <div>
            <p className="text-xs text-gray-400 font-medium mb-0.5">{data.type}</p>
            <h3 className="text-white font-semibold text-sm">{data.name}</h3>
          </div>
        </div>
        <button className="p-2 rounded-lg hover:bg-white/5 text-gray-500 hover:text-white transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-end justify-between relative z-10">
        <div>
          <p className="text-xs text-gray-500 mb-1">Current Status</p>
          <h4 className="text-2xl font-bold text-white tracking-tight">{data.value}</h4>
          <div className="flex items-center gap-1.5 mt-2">
            {data.trendIsPositive ? (
              <TrendingUp className="w-3 h-3 text-green-500" />
            ) : (
              <TrendingDown className="w-3 h-3 text-red-500" />
            )}
            <span className={`text-xs font-medium ${data.trendIsPositive ? 'text-green-500' : 'text-red-500'}`}>
              {data.trend}%
            </span>
          </div>
        </div>

        <div className="h-16 w-24 -mr-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.data}>
              <defs>
                <linearGradient id={`gradient-${data.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={data.chartColor} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={data.chartColor} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke={data.chartColor} 
                strokeWidth={2}
                fill={`url(#gradient-${data.id})`} 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

const ArrowIcon = ({ className }: {className?: string}) => (
  <svg className={`w-3 h-3 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const RevenueChart = ({ data }: { data: { name: string; total: number }[] }) => {
  return (
    <div className="bg-[#1A1B23]/50 border border-gray-800 rounded-2xl p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-white font-semibold text-lg">Analitik Pendapatan</h3>
          <p className="text-gray-500 text-sm">Grafik pendapatan 6 bulan terakhir</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-purple-500"></div>
            <span className="text-xs text-gray-400">Pendapatan</span>
          </div>
        </div>
      </div>
      
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#242632" vertical={false} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6B7280', fontSize: 12 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6B7280', fontSize: 12 }}
              tickFormatter={(value) => `Rp${value/1000000}jt`}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1A1B23', borderColor: '#242632', borderRadius: '8px', color: '#fff' }}
              itemStyle={{ color: '#fff' }}
              formatter={(value: number) => [`Rp ${value.toLocaleString()}`, 'Pendapatan']}
              cursor={{ stroke: '#242632', strokeWidth: 1 }}
            />
            <Area 
              type="monotone" 
              dataKey="total" 
              stroke="#8B5CF6" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorRevenue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

const RoomStatusChart = ({ data }: { data: { name: string; value: number }[] }) => {
  const COLORS = ['#8B5CF6', '#22C55E', '#EF4444', '#F59E0B'];
  
  return (
    <div className="bg-[#1A1B23]/50 border border-gray-800 rounded-2xl p-6 h-full">
      <div className="mb-6">
        <h3 className="text-white font-semibold text-lg">Status Kamar</h3>
        <p className="text-gray-500 text-sm">Distribusi status kamar saat ini</p>
      </div>

      <div className="h-[200px] w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="#1A1B23" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#1A1B23', borderColor: '#242632', borderRadius: '8px', color: '#fff' }}
              itemStyle={{ color: '#fff' }}
            />
          </PieChart>
        </ResponsiveContainer>
        {/* Center Text */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <span className="text-2xl font-bold text-white">{data.reduce((a, b) => a + b.value, 0)}</span>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider">Total</p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {data.map((entry, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
              <span className="text-sm text-gray-300">{entry.name}</span>
            </div>
            <span className="text-sm font-medium text-white">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const RecentActivity = () => {
  const activities = [
    { id: 1, user: 'Budi Santoso', action: 'Membayar tagihan bulan November', time: '2 menit yang lalu', type: 'payment', amount: 'Rp 1.500.000' },
    { id: 2, user: 'Siti Aminah', action: 'Melaporkan kerusakan AC', time: '15 menit yang lalu', type: 'complaint' },
    { id: 3, user: 'Rudi Hartono', action: 'Check-in kamar 102', time: '1 jam yang lalu', type: 'checkin' },
    { id: 4, user: 'Dewi Lestari', action: 'Membayar tagihan bulan November', time: '3 jam yang lalu', type: 'payment', amount: 'Rp 1.200.000' },
  ]

  return (
    <div className="bg-[#1A1B23]/50 border border-gray-800 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-white font-semibold text-lg">Aktivitas Terbaru</h3>
          <p className="text-gray-500 text-sm">Pantau aktivitas terkini di kos anda</p>
        </div>
        <button className="text-purple-400 text-sm hover:text-purple-300 transition-colors">Lihat Semua</button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-4 p-3 rounded-xl hover:bg-[#242632]/50 transition-colors group">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 
              ${activity.type === 'payment' ? 'bg-green-500/10 text-green-500' : 
                activity.type === 'complaint' ? 'bg-red-500/10 text-red-500' : 
                'bg-blue-500/10 text-blue-500'}`}>
              {activity.type === 'payment' ? <Wallet className="w-5 h-5" /> : 
               activity.type === 'complaint' ? <Zap className="w-5 h-5" /> : 
               <Key className="w-5 h-5" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm font-medium text-white truncate">{activity.user}</h4>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
              <p className="text-sm text-gray-400 truncate">{activity.action}</p>
              {activity.amount && (
                <p className="text-xs font-medium text-green-500 mt-1">{activity.amount}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const DuePaymentsWidget = () => {
  const duePayments = [
    { id: 1, name: 'Ahmad Dhani', room: '101', amount: 'Rp 1.500.000', due: 'Hari ini' },
    { id: 2, name: 'Maya Estianty', room: '203', amount: 'Rp 1.200.000', due: 'Besok' },
    { id: 3, name: 'Mulan Jameela', room: '105', amount: 'Rp 1.500.000', due: '2 hari lagi' },
  ]

  return (
    <div className="bg-[#1A1B23]/50 border border-gray-800 rounded-2xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-red-500/10 rounded-lg">
            <Clock className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm">Jatuh Tempo</h3>
            <p className="text-gray-500 text-xs">Segera tagih pembayaran</p>
          </div>
        </div>
        <span className="bg-red-500/10 text-red-500 text-xs font-medium px-2 py-1 rounded-lg border border-red-500/20">
          3 Pending
        </span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pr-1 custom-scrollbar">
        {duePayments.map((payment) => (
          <div key={payment.id} className="flex items-center justify-between p-3 bg-[#13141C] border border-gray-800 rounded-xl hover:border-gray-700 transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-xs font-bold text-white">
                {payment.room}
              </div>
              <div>
                <h4 className="text-sm font-medium text-white">{payment.name}</h4>
                <p className="text-xs text-red-400 font-medium">Due: {payment.due}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400">Tagihan</p>
              <p className="text-sm font-bold text-white">{payment.amount}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 bg-white/5 hover:bg-white/10 text-white py-2.5 rounded-xl text-sm font-medium transition-colors border border-white/10 flex items-center justify-center gap-2">
        <Bell className="w-4 h-4" />
        Ingatkan Semua
      </button>
    </div>
  )
}

const QuickActions = () => {
  const actions = [
    { icon: Users, label: 'Tambah Penghuni', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    { icon: Wallet, label: 'Catat Bayar', color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
    { icon: MessageSquare, label: 'Buat Aduan', color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
    { icon: BedDouble, label: 'Atur Kamar', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {actions.map((action, idx) => (
        <button key={idx} className={`flex items-center gap-3 p-4 rounded-xl border ${action.border} ${action.bg} hover:bg-opacity-20 transition-all group text-left`}>
          <div className={`p-2 rounded-lg bg-[#0D0E14] ${action.color}`}>
            <action.icon className="w-5 h-5" />
          </div>
          <span className={`font-medium text-sm ${action.color} group-hover:text-white transition-colors`}>
            {action.label}
          </span>
        </button>
      ))}
    </div>
  )
}

export function DashboardClient({ stats }: DashboardClientProps) {
  // Transform stats to match the new UI data structure
  const occupancyRate = stats.totalRooms > 0 ? ((stats.activeTenants / stats.totalRooms) * 100).toFixed(1) : '0'
  
  const roomStatsData = [
    {
      id: '1',
      name: 'Okupansi Kos',
      type: 'Overview',
      value: `${occupancyRate}%`,
      trend: 6.25,
      trendIsPositive: true,
      chartColor: '#8B5CF6', // Purple
      data: [40, 30, 60, 50, 70, 65, 85].map((val, i) => ({ i, value: val }))
    },
    {
      id: '2',
      name: 'Pendapatan',
      type: 'Revenue',
      value: `Rp ${(stats.revenue / 1000000).toFixed(1)}Jt`,
      trend: 8.5,
      trendIsPositive: true,
      chartColor: '#FACC15', // Yellow
      data: stats.revenueChartData.length > 0 
        ? stats.revenueChartData.map((d, i) => ({ i, value: d.total })) 
        : [20, 40, 30, 50, 45, 60, 75].map((val, i) => ({ i, value: val }))
    },
    {
      id: '3',
      name: 'Pengaduan',
      type: 'Action Needed',
      value: `${stats.pendingComplaints} Active`,
      trend: 2,
      trendIsPositive: false, 
      chartColor: '#F472B6', // Pink
      data: [5, 8, 4, 3, 6, 2, stats.pendingComplaints].map((val, i) => ({ i, value: val }))
    }
  ]

  return (
    <div className="min-h-screen bg-[#0D0E14] text-white font-sans selection:bg-purple-500/30 -m-8 p-8">
      {/* Header */}
      <Header />

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Section Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-medium text-white">Ringkasan Statistik</h2>
            <p className="text-gray-500 text-sm mt-1">Overview performa kos anda hari ini</p>
          </div>
        </div>

        {/* Quick Actions */}
        <QuickActions />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roomStatsData.map((stat) => (
              <StatCard key={stat.id} data={stat} />
            ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-[400px]">
            <RevenueChart data={stats.revenueChartData} />
          </div>
          <div className="lg:col-span-1 h-[400px]">
            <RoomStatusChart data={stats.roomStatusData} />
          </div>
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RecentActivity />
          </div>
          <div className="lg:col-span-1">
             <DuePaymentsWidget />
          </div>
        </div>

      </div>
    </div>
  )
}