
import React, { useState } from 'react';
import { Court, Booking } from '../types';

interface BookingFlowProps {
  court: Court;
  bookings: Booking[];
  onClose: () => void;
  onConfirm: (booking: Booking) => void;
}

interface Package {
  id: string;
  name: string;
  day: string;
  timeRange: string;
  maxPlayers: number;
  description: string;
  pricePerPerson: number;
}

const PACKAGES: Package[] = [
  {
    id: 'thursday-morning',
    name: 'Cours Collectif Jeudi',
    day: 'Jeudi Matin',
    timeRange: '10:00 - 11:00',
    maxPlayers: 4,
    description: 'Une session technique limitée à 4 joueurs.',
    pricePerPerson: 7.5,
  },
  {
    id: 'saturday-morning-8p',
    name: 'Match Coaching Samedi',
    day: 'Samedi Matin',
    timeRange: '10:30 - 12:00',
    maxPlayers: 8,
    description: 'Session avec tournoi interne et conseils tactiques.',
    pricePerPerson: 12,
  }
];

export const BookingFlow: React.FC<BookingFlowProps> = ({ court, bookings, onClose, onConfirm }) => {
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [userData, setUserData] = useState({ name: '', phone: '' });

  const getRemainingSpots = (pkgId: string, max: number) => {
    const taken = bookings.filter(b => b.date === PACKAGES.find(p => p.id === pkgId)?.day && b.time === PACKAGES.find(p => p.id === pkgId)?.timeRange).length;
    return max - taken;
  };

  const handleConfirm = () => {
    if (!selectedPackage || !userData.name || !userData.phone) return;
    
    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      courtId: court.id,
      courtName: court.name,
      userName: userData.name,
      userPhone: userData.phone,
      date: selectedPackage.day,
      time: selectedPackage.timeRange,
      totalPrice: selectedPackage.pricePerPerson,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    
    onConfirm(newBooking);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" 
        onClick={onClose}
      />
      
      <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-slideUp">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div>
            <h3 className="text-xl font-bold text-gray-800">
              {step === 1 ? 'Réserver une place' : 'Vos Coordonnées'}
            </h3>
            <p className="text-sm text-gray-500">{court.name}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[80vh]">
          {step === 1 ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 mb-8">
                {PACKAGES.map((pkg) => {
                  const spots = getRemainingSpots(pkg.id, pkg.maxPlayers);
                  const isFull = spots <= 0;
                  
                  return (
                    <button
                      key={pkg.id}
                      disabled={isFull}
                      onClick={() => setSelectedPackage(pkg)}
                      className={`text-left p-6 rounded-2xl border-2 transition-all duration-200 flex flex-col md:flex-row justify-between gap-4 ${
                        isFull 
                        ? 'opacity-60 bg-gray-50 border-gray-100 cursor-not-allowed'
                        : selectedPackage?.id === pkg.id 
                          ? 'border-green-500 bg-green-50/30 ring-4 ring-green-100' 
                          : 'border-gray-100 hover:border-gray-200 bg-white'
                      }`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-green-600 bg-green-100 px-2 py-1 rounded">
                            {pkg.day}
                          </span>
                          <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${isFull ? 'bg-red-100 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                            {isFull ? 'Complet' : `${spots} places restantes`}
                          </span>
                        </div>
                        <h4 className="text-xl font-bold text-gray-800 mb-1">{pkg.name}</h4>
                        <p className="text-gray-500 text-sm mb-3">{pkg.timeRange}</p>
                        <p className="text-xs text-gray-400 italic">{pkg.description}</p>
                      </div>
                      <div className="flex flex-col items-end justify-center">
                        <span className="text-2xl font-black text-gray-800">{pkg.pricePerPerson}$</span>
                        <span className="text-xs text-gray-400 uppercase font-bold tracking-tighter">La place</span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <button
                disabled={!selectedPackage}
                onClick={() => setStep(2)}
                className={`w-full py-4 rounded-2xl font-bold text-lg transition-all shadow-xl ${
                  selectedPackage ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Continuer
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Nom de l'adhérent</label>
                  <input 
                    type="text"
                    required
                    placeholder="Jean Dupont"
                    value={userData.name}
                    onChange={(e) => setUserData({...userData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Numéro de téléphone</label>
                  <input 
                    type="tel"
                    required
                    placeholder="+961 70 ..."
                    value={userData.phone}
                    onChange={(e) => setUserData({...userData, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none"
                  />
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-xs text-gray-400 uppercase font-bold mb-2 tracking-widest">Récapitulatif de votre place</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-700">{selectedPackage?.name}</span>
                  <span className="font-black text-green-600">{selectedPackage?.pricePerPerson}$</span>
                </div>
                <p className="text-sm text-gray-500">{selectedPackage?.day} • {selectedPackage?.timeRange}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-4 rounded-2xl font-bold text-gray-500 bg-gray-100 hover:bg-gray-200 transition-all"
                >
                  Retour
                </button>
                <button
                  disabled={!userData.name || !userData.phone}
                  onClick={handleConfirm}
                  className={`flex-[2] py-4 rounded-2xl font-bold text-lg transition-all shadow-xl ${
                    userData.name && userData.phone ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Confirmer ma place
                </button>
              </div>
            </div>
          )}
          
          <p className="text-center text-[10px] text-gray-400 mt-6 uppercase tracking-widest font-bold">
            PadelPlus Achrafieh 🇱🇧
          </p>
        </div>
      </div>
    </div>
  );
};
