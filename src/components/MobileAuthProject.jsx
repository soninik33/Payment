import React, { useState, useEffect } from 'react';

const MobileAuthProject = () => {
  const [step, setStep] = useState(1); 
  const [pin, setPin] = useState([]); // PIN kiritish uchun massiv

  // PIN 4 taga yetganda keyingi bosqichga o'tish
  useEffect(() => {
    if (pin.length === 4) {
      setTimeout(() => setStep(4), 300);
    }
  }, [pin]);

  const handleNumberClick = (num) => {
    if (num === 'x') {
      setPin(prev => prev.slice(0, -1));
    } else if (typeof num === 'number' && pin.length < 4) {
      setPin(prev => [...prev, num]);
    }
  };

  const fadeClass = "flex flex-col h-full transition-all duration-500 ease-in-out";

  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-[375px] h-[780px] bg-white rounded-[50px] shadow-2xl overflow-hidden relative border-[10px] border-gray-900">
        
        {/* Dynamic Island (iPhone uslubida) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-gray-900 rounded-b-2xl z-20"></div>

        <div className="flex justify-between items-center px-8 pt-8 pb-4 text-xs font-bold">
          <span>4:20</span>
          <div className="flex gap-1.5 items-center">
             <div className="flex gap-0.5">
               <div className="w-1 h-2 bg-black"></div>
               <div className="w-1 h-3 bg-black"></div>
               <div className="w-1 h-4 bg-black"></div>
             </div>
             <div className="w-5 h-2.5 border border-black rounded-sm relative">
               <div className="absolute left-0 top-0 h-full bg-black w-3"></div>
             </div>
          </div>
        </div>

        <div className="px-8 pb-10 h-[calc(100%-80px)]">
          {/* 1. LOGIN */}
          {step === 1 && (
            <div className={fadeClass}>
              <div className="flex-1 flex flex-col justify-center space-y-10">
                <h1 className="text-3xl font-black text-center text-gray-800">Bank App</h1>
                <div className="space-y-4">
                  <div className="border-b-2 border-gray-100 py-2 focus-within:border-black transition-colors">
                    <label className="block text-[10px] uppercase text-gray-400 font-bold">Phone Number</label>
                    <div className="flex items-center">
                      <span className="font-bold mr-2">+998</span>
                      <input type="tel" placeholder="90 123 45 67" className="w-full outline-none text-lg font-semibold" />
                    </div>
                  </div>
                  <div className="border-b-2 border-gray-100 py-2 focus-within:border-black transition-colors">
                    <label className="block text-[10px] uppercase text-gray-400 font-bold">Password</label>
                    <input type="password" placeholder="••••••••" className="w-full outline-none text-lg" />
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <button onClick={() => setStep(2)} className="w-full bg-black text-white py-4 rounded-2xl font-bold active:scale-95 transition-transform">Sign In</button>
                <button className="w-full text-gray-400 py-2 text-sm font-semibold">Forgot Password?</button>
              </div>
            </div>
          )}

          {/* 2. SMS */}
          {step === 2 && (
            <div className={fadeClass}>
              <button onClick={() => setStep(1)} className="text-3xl mb-8 self-start">←</button>
              <h2 className="font-black text-2xl mb-2">Confirmation</h2>
              <p className="text-gray-500 text-sm mb-10">We sent a 4-digit code to your phone.</p>
              
              <div className="flex justify-between gap-2 mb-8">
                {[1, 2, 3, 4].map(i => (
                  <input key={i} type="text" maxLength="1" className="w-14 h-16 bg-gray-50 border-2 border-gray-100 rounded-2xl text-center text-2xl font-bold focus:border-black outline-none transition-all" />
                ))}
              </div>
              
              <button onClick={() => setStep(3)} className="mt-auto w-full bg-black text-white py-4 rounded-2xl font-bold active:scale-95 transition-transform">Continue</button>
            </div>
          )}

          {/* 3. PIN (Optimallashgan mantiq bilan) */}
          {step === 3 && (
            <div className={fadeClass}>
              <div className="mt-12 text-center">
                <h2 className="font-black text-2xl mb-4">Secure PIN</h2>
                <div className="flex justify-center gap-4 mb-16">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className={`w-4 h-4 rounded-full border-2 border-black transition-all duration-300 ${pin.length >= i ? 'bg-black scale-110' : 'bg-transparent'}`}></div>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-y-6 text-center">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "x"].map((num, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => handleNumberClick(num)}
                    className={`h-16 w-16 mx-auto rounded-full flex items-center justify-center text-2xl font-bold active:bg-gray-100 transition-colors ${num === "" ? "pointer-events-none" : ""}`}
                  >
                    {num === "x" ? "⌫" : num}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 4. BIOMETRIC */}
          {step === 4 && (
            <div className={fadeClass}>
               <div className="flex-1 flex flex-col items-center justify-center text-center">
                 <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-8 border-2 border-gray-100 animate-bounce">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="1.5">
                      <path d="M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12" strokeLinecap="round" />
                      <path d="M5 15C5 11.134 8.13401 8 12 8C15.866 8 19 11.134 19 15" strokeLinecap="round" />
                      <path d="M8 18C8 15.7909 9.79086 14 12 14C14.2091 14 16 15.7909 16 18" strokeLinecap="round" />
                    </svg>
                 </div>
                 <h2 className="text-xl font-black mb-2">Biometrics</h2>
                 <p className="text-gray-500 text-sm px-10">Sign in faster next time using your fingerprint.</p>
               </div>
               <div className="space-y-3">
                 <button onClick={() => {alert("Muvaffaqiyatli!"); setStep(1); setPin([])}} className="w-full bg-black text-white py-4 rounded-2xl font-bold active:scale-95 transition-transform">Enable Touch ID</button>
                 <button onClick={() => {setStep(1); setPin([])}} className="w-full text-gray-500 font-bold py-2">Skip for now</button>
               </div>
            </div>
          )}
        </div>

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-black rounded-full opacity-10"></div>
      </div>
    </div>
  );
};

export default MobileAuthProject;