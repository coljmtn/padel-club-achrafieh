
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { CourtCard } from './components/CourtCard';
import { BookingFlow } from './components/BookingFlow';
import { Court, CourtType, Booking } from './types';

const COURTS: Court[] = [
  {
    id: 'achrafieh-1',
    name: 'The Padelist Achrafieh',
    type: CourtType.PANORAMIC,
    pricePerHour: 7.5,
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&q=80&w=800',
    rating: 5.0,
    features: ['Achrafieh High-End', 'Tapis WPT', 'Éclairage Premium', 'Zone Lounge']
  }
];

const App: React.FC = () => {
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [view, setView] = useState<'home' | 'my-bookings' | 'admin'>('home');

  useEffect(() => {
    const saved = localStorage.getItem('padel_bookings');
    if (saved) {
      setBookings(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('padel_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const handleBookingComplete = (booking: Booking) => {
    setBookings(prev => [booking, ...prev]);
    setSelectedCourt(null);
    setView('my-bookings');
  };

  const handleCancelBooking = (bookingId: string) => {
    if (window.confirm("Voulez-vous vraiment annuler votre place ? Elle sera remise à disposition immédiatement.")) {
      setBookings(prev => prev.filter(b => b.id !== bookingId));
    }
  };

  const totalRevenue = bookings.reduce((acc, curr) => acc + curr.totalPrice, 0);

  return (
    <Layout currentView={view} setView={setView}>
      {view === 'home' && (
        <div className="space-y-8 animate-fadeIn">
          <section className="relative h-64 md:h-96 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1543731068-7e0f5beff43a?auto=format&fit=crop&q=80&w=1200" 
              alt="Zaitunay Bay Beirut" 
              className="w-full h-full object-cover brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col items-center justify-center text-white p-6 text-center">
              <div className="mb-4 flex items-center gap-3">
                 <span className="text-4xl">🇱🇧</span>
                 <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">The Padelist</h1>
              </div>
              <p className="text-xl md:text-2xl font-light text-green-400 mb-4 tracking-[0.2em] uppercase">Achrafieh Courts</p>
              <p className="text-lg opacity-90 max-w-xl font-medium">
                L'excellence du padel au cœur de Beyrouth.
              </p>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Votre Club</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {COURTS.map(court => (
                <CourtCard 
                  key={court.id} 
                  court={court} 
                  onSelect={() => setSelectedCourt(court)} 
                />
              ))}
            </div>
          </section>
        </div>
      )}

      {view === 'my-bookings' && (
        <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Mes Réservations</h2>
          {bookings.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
              <div className="text-5xl mb-4">🎾</div>
              <h3 className="text-xl font-semibold text-gray-700">Aucune session réservée</h3>
              <p className="text-gray-500 mt-2">Réservez votre place à Achrafieh dès maintenant.</p>
              <button 
                onClick={() => setView('home')}
                className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl font-medium transition-colors"
              >
                Voir les disponibilités
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map(booking => (
                <div key={booking.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center text-3xl">
                      👤
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-800">{booking.courtName}</h4>
                      <p className="text-gray-600 font-medium">{booking.date}</p>
                      <p className="text-gray-400 text-sm">{booking.time} • 1 Place</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-4 md:pt-0">
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Prix payé</p>
                      <span className="text-green-600 font-bold">{booking.totalPrice}$</span>
                    </div>
                    <button 
                      onClick={() => handleCancelBooking(booking.id)}
                      className="bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-xl text-sm font-bold transition-colors"
                    >
                      Se désister
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {view === 'admin' && (
        <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Console d'Administration</h2>
            <div className="flex gap-4">
              <div className="bg-green-600 text-white px-6 py-3 rounded-2xl shadow-lg">
                <p className="text-xs uppercase opacity-80 font-bold">Total Encaissé</p>
                <p className="text-2xl font-black">{totalRevenue}$</p>
              </div>
              <div className="bg-white border border-gray-100 px-6 py-3 rounded-2xl shadow-sm">
                <p className="text-xs uppercase text-gray-400 font-bold">Inscriptions</p>
                <p className="text-2xl font-black text-gray-800">{bookings.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-xs uppercase font-bold tracking-wider">
                    <th className="px-6 py-4">Client</th>
                    <th className="px-6 py-4">Contact</th>
                    <th className="px-6 py-4">Session</th>
                    <th className="px-6 py-4">Date & Heure</th>
                    <th className="px-6 py-4 text-right">Montant</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-gray-800">{b.userName}</td>
                      <td className="px-6 py-4 text-gray-600">{b.userPhone}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{b.courtName}</td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-gray-800">{b.date}</p>
                        <p className="text-xs text-gray-400">{b.time}</p>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-bold text-gray-800">
                          {b.totalPrice}$
                        </span>
                      </td>
                      <td className="px-6 py-4">
                         <button 
                          onClick={() => handleCancelBooking(b.id)}
                          className="text-red-400 hover:text-red-600 p-2"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {selectedCourt && (
        <BookingFlow 
          court={selectedCourt} 
          bookings={bookings}
          onClose={() => setSelectedCourt(null)} 
          onConfirm={handleBookingComplete}
        />
      )}
    </Layout>
  );
};

export default App;
