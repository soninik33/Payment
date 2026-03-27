import React, { useState, useEffect } from 'react';
import { 
  FiBell, FiHome, FiPieChart, FiSettings, 
  FiUser, FiArrowUpRight, FiChevronLeft, 
  FiPlus, FiCreditCard, FiMapPin, FiDelete, FiSearch,
  FiZap, FiDroplet, FiGlobe, FiTv, FiSmartphone, FiCheckCircle,
  FiMoon, FiSun, FiNavigation, FiShoppingCart, FiCoffee, FiActivity,
  FiLogOut, FiCamera, FiCheck
} from 'react-icons/fi';

const App = () => {
  const [screen, setScreen] = useState('login');
  const [history, setHistory] = useState(['login']);
  const [pin, setPin] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [lang, setLang] = useState('ru');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState(null);
  const [payAmount, setPayAmount] = useState('');
  const [smsCode, setSmsCode] = useState('');

  // Profil ma'lumotlari uchun state
  const [userName, setUserName] = useState('Ziyoda');
  const [userPhone, setUserPhone] = useState('+998 '); // Boshlang'ich kod qoldirildi
  const [userAvatar, setUserAvatar] = useState('https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200');

  const CORRECT_PIN = "1605";

  const translations = {
    en: {
      welcome: "Welcome",
      signin: "SIGN IN",
      verify: "Verification",
      cont: "CONTINUE",
      pin: "Enter Secret PIN",
      balance: "Total Balance",
      recent: "Transactions",
      seeAll: "See All",
      pay: "Pay",
      analytics: "Analytics",
      atm: "Mars IT School ATM",
      loc: "Yunusobod District, Tashkent",
      dir: "GET DIRECTIONS",
      success: "Success!",
      done: "DONE",
      phone: "Phone Number",
      pass: "Password",
      search: "Search brands...",
      history: "All History",
      settings: "Settings",
      logout: "Log Out",
      save: "SAVE CHANGES",
      acc: "Account ID"
    },
    ru: {
      welcome: "Добро пожаловать",
      signin: "ВОЙТИ",
      verify: "Верификация",
      cont: "ПРОДОЛЖИТЬ",
      pin: "Введите ПИН-код",
      balance: "Общий баланс",
      recent: "Транзакции",
      seeAll: "Все",
      pay: "Оплата",
      analytics: "Аналитика",
      atm: "Mars IT School ATM",
      loc: "Юнусабадский район, Ташкент",
      dir: "МАРШРУТ",
      success: "Успешно!",
      done: "ГОТОВО",
      phone: "Номер телефона",
      pass: "Пароль",
      search: "Поиск брендов...",
      history: "Вся история",
      settings: "Настройки",
      logout: "Выйти",
      save: "СОХРАНИТЬ",
      acc: "Номер счета"
    }
  };

  const t = translations[lang];

  const services = [
    { n: 'Netflix', i: <FiTv />, c: 'bg-red-600', cat: 'Entertainment' },
    { n: 'Spotify', i: <FiActivity />, c: 'bg-green-500', cat: 'Music' },
    { n: 'Steam', i: <FiActivity />, c: 'bg-blue-800', cat: 'Gaming' },
    { n: 'Amazon', i: <FiShoppingCart />, c: 'bg-orange-500', cat: 'Shopping' },
    { n: 'Mars IT School', i: <FiGlobe />, c: 'bg-red-500', cat: 'Education' },
    { n: 'Electricity', i: <FiZap />, c: 'bg-yellow-500', cat: 'Utilities' },
    { n: 'Beeline', i: <FiSmartphone />, c: 'bg-yellow-400 text-black', cat: 'Telecom' },
    { n: 'Ucell', i: <FiSmartphone />, c: 'bg-purple-600', cat: 'Telecom' },
  ];

  const navigateTo = (nextScreen) => {
    setHistory(prev => [...prev, nextScreen]);
    setScreen(nextScreen);
  };

  const goBack = () => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      setScreen(newHistory[newHistory.length - 1]);
      setHistory(newHistory);
    }
  };

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === CORRECT_PIN) {
        setTimeout(() => { navigateTo('dash'); setPin(''); }, 300);
      } else {
        setTimeout(() => setPin(''), 500);
      }
    }
  }, [pin]);

  const theme = {
    bg: isDarkMode ? 'bg-[#0A0A0A]' : 'bg-[#F4F7F6]',
    card: isDarkMode ? 'bg-[#111111]' : 'bg-white',
    text: isDarkMode ? 'text-white' : 'text-[#1A1A1A]',
    btn: isDarkMode ? 'bg-white text-black' : 'bg-black text-white',
    border: isDarkMode ? 'border-white/5' : 'border-gray-200',
    sub: isDarkMode ? 'text-gray-500' : 'text-gray-400'
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-[#121212]' : 'bg-[#E5EAE9]'} flex items-center justify-center p-4`}>
      <div className={`w-full max-w-[375px] h-[812px] ${theme.bg} rounded-[60px] shadow-2xl overflow-hidden relative border-[10px] ${isDarkMode ? 'border-[#1C1C1E]' : 'border-white'}`}>
        
        {/* Notch */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-3xl z-50"></div>

        <div className="h-full pt-4 overflow-hidden">
          
          {/* LOGIN - Raqam yozish imkoniyati qo'shildi */}
          {screen === 'login' && (
            <div className={`h-full p-8 flex flex-col ${theme.text}`}>
              <div className="flex-1 flex flex-col justify-center space-y-12">
                <div className="text-center">
                  <h1 className="text-4xl font-black tracking-tighter bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent uppercase">FINTECH.GO</h1>
                  <p className={`${theme.sub} text-sm mt-2`}>{t.welcome}</p>
                </div>
                <div className="space-y-4">
                  <input 
                    type="tel" 
                    value={userPhone} 
                    onChange={(e) => setUserPhone(e.target.value)} 
                    placeholder={t.phone}
                    className={`${theme.card} w-full p-5 rounded-3xl border ${theme.border} outline-none font-bold focus:border-blue-500 transition-all`} 
                  />
                  <input type="password" placeholder={t.pass} className={`${theme.card} w-full p-5 rounded-3xl border ${theme.border} outline-none font-bold`} />
                </div>
              </div>
              <button onClick={() => navigateTo('sms')} className={`mb-10 w-full ${theme.btn} py-5 rounded-[30px] font-black shadow-xl`}>{t.signin}</button>
            </div>
          )}

          {/* SMS */}
          {screen === 'sms' && (
            <div className={`h-full p-8 flex flex-col ${theme.text}`}>
              <button onClick={goBack} className="p-3 self-start opacity-50"><FiChevronLeft size={24}/></button>
              <div className="mt-20 text-center space-y-4">
                <h2 className="text-3xl font-black">{t.verify}</h2>
                <input autoFocus type="number" value={smsCode} onChange={(e) => setSmsCode(e.target.value)} placeholder="0000" className="bg-transparent w-full text-center outline-none text-5xl tracking-[1rem] font-black mt-16 text-blue-500" />
              </div>
              <button onClick={() => navigateTo('pin')} className={`mt-auto mb-10 w-full ${theme.btn} py-5 rounded-[30px] font-black`}>{t.cont}</button>
            </div>
          )}

          {/* PIN */}
          {screen === 'pin' && (
            <div className={`h-full p-8 flex flex-col items-center ${theme.text}`}>
              <div className="w-full"><button onClick={goBack} className="p-3 opacity-50"><FiChevronLeft size={24}/></button></div>
              <h2 className="mt-10 text-xl font-black">{t.pin}</h2>
              <div className="flex gap-4 mt-10">
                {[1,2,3,4].map(i => (
                  <div key={i} className={`w-4 h-4 rounded-full border-2 border-blue-600 transition-all ${pin.length >= i ? 'bg-blue-600 shadow-[0_0_10px_#2563eb]' : ''}`}></div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-8 mt-20">
                {[1,2,3,4,5,6,7,8,9,null,0,'x'].map((n, i) => (
                  <button key={i} onClick={() => n === 'x' ? setPin(pin.slice(0, -1)) : n !== null && pin.length < 4 && setPin(pin+n)} 
                    className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold active:scale-90 transition-all ${n === null ? 'invisible' : theme.card + ' border ' + theme.border}`}>
                    {n === 'x' ? <FiDelete /> : n}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* DASHBOARD */}
          {screen === 'dash' && (
            <div className={`h-full overflow-y-auto pb-32 ${theme.text} scrollbar-hide`}>
              <div className={`flex justify-between items-center py-6 px-8 sticky top-0 ${theme.bg}/80 backdrop-blur-xl z-20`}>
                <div className="flex items-center gap-3">
                  <img src={userAvatar} className="w-10 h-10 rounded-xl object-cover border border-white/10" alt="p" />
                  <span className="font-bold text-sm tracking-tight">{userName}</span>
                </div>
                <button onClick={() => setIsDarkMode(!isDarkMode)} className={`p-2.5 ${theme.card} rounded-xl border ${theme.border}`}>
                  {isDarkMode ? <FiSun className="text-yellow-500"/> : <FiMoon className="text-blue-500"/>}
                </button>
              </div>
              <div className="px-6 mt-4">
                <div className="bg-white text-black p-8 rounded-[40px] shadow-2xl relative overflow-hidden">
                  <p className="text-[10px] font-black uppercase opacity-50">{t.balance}</p>
                  <h3 className="text-4xl font-black mt-2 tracking-tighter">$45,230.00</h3>
                  <div className="mt-12 flex justify-between items-center opacity-40 text-[10px] font-bold"><span>**** 4567</span><div className="flex -space-x-3"><div className="w-8 h-8 bg-red-500 rounded-full"></div><div className="w-8 h-8 bg-orange-400 rounded-full"></div></div></div>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4 px-8 mt-10">
                {[{i:<FiArrowUpRight/>, l:'Send', s:'all_tx'}, {i:<FiPlus/>, l:t.pay, s:'payments'}, {i:<FiPieChart/>, l:'Stat', s:'stat'}, {i:<FiMapPin/>, l:'ATM', s:'atm'}].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2">
                    <button onClick={() => navigateTo(item.s)} className={`w-14 h-14 ${theme.card} border ${theme.border} rounded-2xl flex items-center justify-center active:scale-90 transition-all shadow-sm text-blue-500`}>{item.i}</button>
                    <span className={`text-[10px] font-black uppercase ${theme.sub}`}>{item.l}</span>
                  </div>
                ))}
              </div>
              <div className="px-8 mt-10 space-y-4">
                <div className="flex justify-between items-center"><h4 className="font-black text-lg">{t.recent}</h4><button onClick={() => navigateTo('all_tx')} className="text-xs text-blue-600 font-bold">{t.seeAll}</button></div>
                {services.slice(0, 4).map((s, i) => (
                  <div key={i} className={`flex justify-between items-center p-4 ${theme.card} rounded-[30px] border ${theme.border}`}>
                    <div className="flex items-center gap-4"><div className={`w-12 h-12 ${s.c} rounded-2xl flex items-center justify-center text-white`}>{s.i}</div><div><p className="text-sm font-bold">{s.n}</p><p className={`text-[10px] ${theme.sub}`}>27.03.2026</p></div></div>
                    <span className="font-black text-sm text-red-500">-$15.00</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS (EDIT PROFILE & LOGOUT) */}
          {screen === 'settings' && (
            <div className={`h-full p-8 ${theme.text} overflow-y-auto pb-32 scrollbar-hide`}>
              <h2 className="text-3xl font-black mb-8">{t.settings}</h2>
              <div className={`${theme.card} p-6 rounded-[40px] border ${theme.border} mb-6`}>
                <div className="flex flex-col items-center gap-4 mb-8">
                  <div className="relative group">
                    <img src={userAvatar} className="w-24 h-24 rounded-[35px] object-cover border-4 border-blue-500/20" alt="avatar" />
                    <div className="absolute -bottom-2 -right-2 bg-blue-600 p-2 rounded-xl text-white"><FiCamera size={16}/></div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold opacity-50 uppercase ml-2">Name</label>
                    <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} className={`w-full p-4 mt-1 rounded-2xl ${theme.bg} border ${theme.border} outline-none font-bold`} />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold opacity-50 uppercase ml-2">Phone</label>
                    <input type="text" value={userPhone} onChange={(e) => setUserPhone(e.target.value)} className={`w-full p-4 mt-1 rounded-2xl ${theme.bg} border ${theme.border} outline-none font-bold`} />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold opacity-50 uppercase ml-2">Avatar URL</label>
                    <input type="text" value={userAvatar} onChange={(e) => setUserAvatar(e.target.value)} placeholder="https://..." className={`w-full p-4 mt-1 rounded-2xl ${theme.bg} border ${theme.border} outline-none font-xs text-blue-500 overflow-hidden text-ellipsis`} />
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <button onClick={() => setLang(lang === 'en' ? 'ru' : 'en')} className={`w-full flex justify-between items-center p-5 ${theme.card} rounded-[30px] border ${theme.border}`}>
                  <div className="flex items-center gap-4"><FiGlobe className="text-blue-500" /><span className="font-bold">Language</span></div>
                  <span className="font-black uppercase text-xs">{lang === 'en' ? 'English' : 'Русский'}</span>
                </button>
                <button onClick={() => { setScreen('login'); setHistory(['login']); }} className={`w-full flex justify-between items-center p-5 ${theme.card} rounded-[30px] border ${theme.border} text-red-500`}>
                  <div className="flex items-center gap-4"><FiLogOut /><span className="font-bold">{t.logout}</span></div>
                </button>
              </div>
            </div>
          )}

          {/* PAYMENTS WITH WORKING SEARCH */}
          {screen === 'payments' && (
            <div className={`h-full p-8 ${theme.text} overflow-y-auto pb-32 scrollbar-hide`}>
              <div className="flex items-center gap-4 mb-8">
                <button onClick={goBack} className={`p-3 ${theme.card} rounded-2xl border ${theme.border}`}><FiChevronLeft/></button>
                <h2 className="text-xl font-black">{t.pay}</h2>
              </div>
              <div className={`${theme.card} p-4 rounded-2xl border ${theme.border} flex items-center gap-3 mb-8 focus-within:border-blue-500 transition-colors`}>
                <FiSearch className="opacity-50" />
                <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} type="text" placeholder={t.search} className="bg-transparent w-full outline-none text-sm font-bold" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {services.filter(s => s.n.toLowerCase().includes(searchQuery.toLowerCase())).map((s, i) => (
                  <button key={i} onClick={() => { setSelectedService(s); navigateTo('pay_detail'); }} className={`${theme.card} p-6 rounded-[40px] border ${theme.border} flex flex-col items-center gap-3 active:scale-95 transition-all`}>
                    <div className={`w-14 h-14 ${s.c} rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg`}>{s.i}</div>
                    <span className="text-[10px] font-black uppercase tracking-tighter">{s.n}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {screen === 'pay_detail' && (
            <div className={`h-full p-8 ${theme.text} flex flex-col`}>
              <button onClick={goBack} className="p-3 mb-8 self-start opacity-50"><FiChevronLeft size={24}/></button>
              <div className="flex-1 space-y-8">
                <div className="flex items-center gap-4"><div className={`w-16 h-16 ${selectedService?.c} rounded-2xl flex items-center justify-center text-white text-3xl shadow-xl`}>{selectedService?.i}</div><div><h2 className="text-2xl font-black">{selectedService?.n}</h2><p className="text-xs opacity-50 uppercase font-bold">{selectedService?.cat}</p></div></div>
                <div className="space-y-4">
                  <div className={`${theme.card} p-6 rounded-3xl border ${theme.border}`}><label className="text-[10px] font-bold opacity-50 uppercase">{t.acc}</label><input type="text" placeholder="ID Number" className="bg-transparent w-full outline-none mt-1 font-bold text-lg" /></div>
                  <div className={`${theme.card} p-6 rounded-3xl border ${theme.border}`}><label className="text-[10px] font-bold opacity-50 uppercase">Amount ($)</label><input value={payAmount} onChange={(e) => setPayAmount(e.target.value)} type="number" placeholder="0.00" className="bg-transparent w-full outline-none mt-1 font-bold text-3xl text-blue-500" /></div>
                </div>
              </div>
              <button onClick={() => navigateTo('success')} className={`mb-10 w-full ${theme.btn} py-5 rounded-[30px] font-black`}>{t.signin}</button>
            </div>
          )}

          {screen === 'success' && (
            <div className={`h-full p-8 flex flex-col items-center justify-center text-center ${theme.text}`}>
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white mb-8 shadow-2xl shadow-green-500/50"><FiCheckCircle size={50}/></div>
              <h2 className="text-3xl font-black mb-2">{t.success}</h2>
              <p className={`${theme.sub} mb-10`}>${payAmount} to {selectedService?.n}</p>
              <button onClick={() => { setPayAmount(''); navigateTo('dash'); }} className={`w-full ${theme.btn} py-5 rounded-[30px] font-black`}>{t.done}</button>
            </div>
          )}

          {screen === 'all_tx' && (
            <div className={`p-8 ${theme.text} h-full overflow-y-auto pb-20 scrollbar-hide`}>
              <button onClick={goBack} className="mb-8"><FiChevronLeft size={24}/></button>
              <h2 className="text-3xl font-black mb-8">{t.history}</h2>
              <div className="space-y-4">
                {services.map((s, i) => (
                  <div key={i} className={`flex justify-between items-center p-5 ${theme.card} rounded-[30px] border ${theme.border}`}>
                    <div className="flex items-center gap-4"><div className={`w-10 h-10 ${s.c} rounded-xl flex items-center justify-center text-white`}>{s.i}</div><p className="font-bold text-sm">{s.n}</p></div>
                    <span className="font-black text-xs text-red-500">-$25.00</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {screen === 'atm' && (
            <div className={`h-full flex flex-col relative ${theme.text}`}>
              <button onClick={goBack} className="absolute top-8 left-8 z-10 p-4 bg-black/50 text-white rounded-2xl backdrop-blur-md"><FiChevronLeft/></button>
              <div className="flex-1 bg-zinc-900 relative">
                <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=375&h=500" className="w-full h-full object-cover opacity-60" alt="map" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"><div className="w-12 h-12 bg-blue-600 rounded-full border-4 border-white shadow-2xl flex items-center justify-center animate-bounce"><FiMapPin className="text-white"/></div></div>
              </div>
              <div className={`p-8 ${theme.card} rounded-t-[40px] -mt-10 z-20 border-t ${theme.border} shadow-2xl`}><h3 className="font-black text-xl">{t.atm}</h3><p className={`${theme.sub} text-sm mb-6`}>{t.loc}</p><button className={`w-full ${theme.btn} py-4 rounded-2xl flex items-center justify-center gap-3 font-bold`}><FiNavigation /> {t.dir}</button></div>
            </div>
          )}

          {screen === 'stat' && (
            <div className={`p-8 ${theme.text} h-full overflow-y-auto pb-20 scrollbar-hide`}>
              <button onClick={goBack} className="mb-8"><FiChevronLeft size={24}/></button>
              <h2 className="text-3xl font-black mb-8">{t.analytics}</h2>
              <div className={`${theme.card} p-6 rounded-[40px] border ${theme.border} h-48 flex items-end gap-2 mb-10`}>{[50, 80, 45, 90, 60, 75, 55].map((h, i) => (<div key={i} style={{height: `${h}%`}} className="flex-1 bg-blue-600 rounded-t-lg opacity-80"></div>))}</div>
              <div className="space-y-4">{['Shopping', 'Education', 'Food'].map((cat, i) => (<div key={i} className={`flex justify-between p-6 ${theme.card} rounded-3xl border ${theme.border}`}><span className="font-bold">{cat}</span><span className="font-black text-blue-500">$200.00</span></div>))}</div>
            </div>
          )}

        </div>

        {/* BOTTOM NAV */}
        {['dash', 'stat', 'atm', 'payments', 'all_tx', 'settings'].includes(screen) && (
          <div className={`absolute bottom-0 w-full ${isDarkMode ? 'bg-black/80' : 'bg-white/90'} backdrop-blur-xl border-t ${theme.border} px-10 py-8 flex justify-between items-center z-40`}>
            <button onClick={() => navigateTo('dash')} className={screen === 'dash' ? 'text-blue-500' : 'text-gray-500'}><FiHome size={22}/></button>
            <button onClick={() => navigateTo('stat')} className={screen === 'stat' ? 'text-blue-600' : 'text-gray-500'}><FiPieChart size={22}/></button>
            <div onClick={() => navigateTo('payments')} className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white -mt-16 border-[6px] ${isDarkMode ? 'border-[#0A0A0A]' : 'border-white'} shadow-xl cursor-pointer active:scale-90 transition-all"><FiPlus size={24}/></div>
            <button onClick={() => navigateTo('atm')} className={screen === 'atm' ? 'text-blue-600' : 'text-gray-500'}><FiMapPin size={22}/></button>
            <button onClick={() => navigateTo('settings')} className={screen === 'settings' ? 'text-blue-500' : 'text-gray-500'}><FiSettings size={22}/></button>
          </div>
        )}

        <div className={`absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 ${isDarkMode ? 'bg-white/10' : 'bg-black/10'} rounded-full z-50`}></div>
      </div>
    </div>
  );
};

export default App;