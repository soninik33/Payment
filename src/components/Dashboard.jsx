import React from 'react';
import { 
  FiBell, FiSearch, FiHome, FiPieChart, 
  FiSettings, FiUser, FiArrowUpRight, FiDownload 
} from 'react-icons/fi';

const Dashboard = () => {
  return (
    <div className="flex justify-center bg-gray-200 min-h-screen p-4 font-sans">
      {/* iPhone Case Simulation */}
      <div className="w-full max-w-[375px] bg-white rounded-[50px] shadow-2xl overflow-hidden flex flex-col h-[812px] relative border-[8px] border-gray-900">
        
        {/* Notch / Dynamic Island Simulation */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-2xl z-20"></div>

        {/* Header */}
        <div className="px-6 pt-12 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer active:opacity-70 transition-opacity">
            <div className="w-9 h-9 bg-gradient-to-tr from-gray-100 to-gray-200 rounded-full flex items-center justify-center border border-gray-200">
              <FiUser className="text-gray-600" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-400 font-bold uppercase leading-none">Welcome back,</span>
              <span className="font-black text-gray-800 leading-tight">Trump ⌄</span>
            </div>
          </div>
          <button className="relative p-2.5 bg-gray-50 rounded-xl border border-gray-100 active:scale-90 transition-transform">
            <FiBell className="text-xl text-gray-700" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-orange-500 rounded-full border-2 border-white"></span>
          </button>
        </div>

        {/* Card Section */}
        <div className="px-6 py-2">
          <div className="bg-[#121212] text-white p-7 rounded-[35px] shadow-2xl relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-xs opacity-60 font-medium mb-1">Total Balance</p>
              <h2 className="text-3xl font-black mb-8 tracking-tight">$45,230.00</h2>
              
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium tracking-widest opacity-80">**** 4567</p>
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 bg-red-500 rounded-full border border-white/10"></div>
                  <div className="w-7 h-7 bg-orange-400 rounded-full border border-white/10 opacity-90"></div>
                </div>
              </div>
            </div>
            {/* Dekorativ effektlar */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors"></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-6 py-6 flex justify-between items-center">
          {[
            { icon: <FiArrowUpRight />, label: 'Send', color: 'text-blue-500' },
            { icon: <FiDownload />, label: 'Receive', color: 'text-green-500' },
            { icon: <FiPieChart />, label: 'Stats', color: 'text-purple-500' },
            { icon: <FiSearch />, label: 'Pay', color: 'text-orange-500' }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <button className={`w-14 h-14 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center text-2xl shadow-sm active:scale-90 transition-all hover:bg-white`}>
                <span className={item.color}>{item.icon}</span>
              </button>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-tighter">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Recent Transactions */}
        <div className="px-6 py-2 flex-1 overflow-y-auto scrollbar-hide">
          <div className="flex justify-between items-center mb-5">
            <h4 className="font-black text-gray-900 text-lg">Recent activity</h4>
            <button className="text-xs text-orange-600 font-bold active:opacity-50 transition-opacity">See all</button>
          </div>
          
          <div className="space-y-3 pb-10">
            {[
              { name: 'Apple Store', date: 'Today, 12:40', amount: '-$1,299.00', icon: 'A', bg: 'bg-black text-white' },
              { name: 'Netflix', date: 'Yesterday', amount: '-$15.99', icon: 'N', bg: 'bg-red-600 text-white' },
              { name: 'Amazon', date: '24 March', amount: '-$120.50', icon: 'Z', bg: 'bg-orange-400 text-white' },
              { name: 'Salary', date: '20 March', amount: '+$4,500.00', icon: 'S', bg: 'bg-green-500 text-white' },
            ].map((tx, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50/50 border border-gray-100 rounded-[24px] hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-sm shadow-sm ${tx.bg}`}>
                    {tx.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{tx.name}</p>
                    <p className="text-[10px] text-gray-400 font-medium">{tx.date}</p>
                  </div>
                </div>
                <span className={`text-sm font-black ${tx.amount.startsWith('+') ? 'text-green-600' : 'text-gray-900'}`}>
                  {tx.amount}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="px-10 py-6 bg-white/80 backdrop-blur-md border-t border-gray-100 flex justify-between items-center z-10">
          <FiHome className="text-2xl text-black cursor-pointer" />
          <FiPieChart className="text-2xl text-gray-300 hover:text-gray-500 transition-colors cursor-pointer" />
          <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center text-white shadow-lg -mt-12 border-[4px] border-white active:scale-95 transition-transform cursor-pointer">
             <FiPlus size={24} />
          </div>
          <FiSearch className="text-2xl text-gray-300 hover:text-gray-500 transition-colors cursor-pointer" />
          <FiSettings className="text-2xl text-gray-300 hover:text-gray-500 transition-colors cursor-pointer" />
        </div>
        
        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-black/10 rounded-full"></div>
      </div>
    </div>
  );
};

// FiPlus ikonkasini ham import qilish kerak
import { FiPlus } from 'react-icons/fi';

export default Dashboard;