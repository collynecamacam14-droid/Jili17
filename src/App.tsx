/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Gamepad2, 
  Trophy, 
  Gift, 
  User as UserIcon, 
  Search, 
  Bell, 
  Menu, 
  X, 
  ChevronRight, 
  Flame, 
  Star,
  Wallet,
  Coins,
  Dices,
  Clapperboard,
  LayoutGrid
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Game, User } from './types';

const GAMES: Game[] = [
  { id: '1', title: 'Dragon Fortune', category: 'Slots', image: 'https://picsum.photos/seed/dragon/400/500', provider: 'Jili Gaming', isHot: true },
  { id: '2', title: 'Golden Empire', category: 'Slots', image: 'https://picsum.photos/seed/empire/400/500', provider: 'Jili Gaming', isHot: true },
  { id: '3', title: 'Mega Ace', category: 'Slots', image: 'https://picsum.photos/seed/ace/400/500', provider: 'Jili Gaming', isNew: true },
  { id: '4', title: 'Boxing King', category: 'Slots', image: 'https://picsum.photos/seed/boxing/400/500', provider: 'Jili Gaming' },
  { id: '5', title: 'Lightning Roulette', category: 'Live', image: 'https://picsum.photos/seed/roulette/400/500', provider: 'Evolution' },
  { id: '6', title: 'Blackjack VIP', category: 'Table', image: 'https://picsum.photos/seed/blackjack/400/500', provider: 'Pragmatic Play' },
  { id: '7', title: 'Crazy Time', category: 'Live', image: 'https://picsum.photos/seed/crazy/400/500', provider: 'Evolution', isHot: true },
  { id: '8', title: 'Super Ace', category: 'Slots', image: 'https://picsum.photos/seed/super/400/500', provider: 'Jili Gaming' },
];

const CATEGORIES = [
  { id: 'all', label: 'All Games', icon: LayoutGrid },
  { id: 'Slots', label: 'Slots', icon: Gamepad2 },
  { id: 'Live', label: 'Live Casino', icon: Clapperboard },
  { id: 'Table', label: 'Table Games', icon: Dices },
  { id: 'Jackpot', label: 'Jackpots', icon: Trophy },
];

const PROVIDERS = [
  { id: 'All', label: 'All Providers' },
  { id: 'Jili Gaming', label: 'Jili Gaming' },
  { id: 'Evolution', label: 'Evolution' },
  { id: 'Pragmatic Play', label: 'Pragmatic Play' },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProvider, setSelectedProvider] = useState('All');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [user, setUser] = useState<User>({
    name: 'LuckyPlayer17',
    balance: 12500.50,
    currency: 'PHP'
  });

  const filteredGames = GAMES.filter(game => {
    const categoryMatch = selectedCategory === 'all' || game.category === selectedCategory;
    const providerMatch = selectedProvider === 'All' || game.provider === selectedProvider;
    return categoryMatch && providerMatch;
  });

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-emerald-500/30">
      {/* Sidebar */}
      <aside 
        className={`fixed left-0 top-0 h-full bg-[#111111] border-r border-white/5 z-50 transition-all duration-300 ${
          isSidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <span className="font-bold text-xl">J</span>
          </div>
          {isSidebarOpen && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-bold text-2xl tracking-tighter"
            >
              JILI<span className="text-emerald-500">17</span>
            </motion.span>
          )}
        </div>

        <nav className="mt-8 px-4 space-y-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all ${
                selectedCategory === cat.id 
                  ? 'bg-emerald-500/10 text-emerald-500' 
                  : 'text-zinc-500 hover:text-white hover:bg-white/5'
              }`}
            >
              <cat.icon size={22} />
              {isSidebarOpen && <span className="font-medium">{cat.label}</span>}
            </button>
          ))}
          
          <div className="pt-8 pb-4">
            <div className="h-px bg-white/5 mx-2" />
          </div>

          <button className="w-full flex items-center gap-4 p-3 rounded-xl text-zinc-500 hover:text-white hover:bg-white/5 transition-all">
            <Gift size={22} />
            {isSidebarOpen && <span className="font-medium">Promotions</span>}
          </button>
          <button className="w-full flex items-center gap-4 p-3 rounded-xl text-zinc-500 hover:text-white hover:bg-white/5 transition-all">
            <Trophy size={22} />
            {isSidebarOpen && <span className="font-medium">Tournaments</span>}
          </button>
        </nav>

        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 p-2 hover:bg-white/5 rounded-full text-zinc-500 transition-all"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </aside>

      {/* Main Content */}
      <main className={`transition-all duration-300 ${isSidebarOpen ? 'pl-64' : 'pl-20'}`}>
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 sticky top-0 bg-[#0A0A0A]/80 backdrop-blur-xl z-40">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
              <input 
                type="text" 
                placeholder="Search games, providers..."
                className="w-full bg-white/5 border border-white/5 rounded-full py-2.5 pl-12 pr-4 focus:outline-none focus:border-emerald-500/50 transition-all text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2">
              <Wallet className="text-emerald-500" size={18} />
              <span className="font-bold text-emerald-500">
                {user.currency} {user.balance.toLocaleString()}
              </span>
              <button className="bg-emerald-500 hover:bg-emerald-400 text-black p-1 rounded-full transition-all">
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-zinc-400 hover:text-white transition-all relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-[#0A0A0A]" />
              </button>
              <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center overflow-hidden cursor-pointer hover:border-emerald-500 transition-all">
                <UserIcon size={20} className="text-zinc-400" />
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* Hero Banner */}
          <section className="relative h-[450px] rounded-3xl overflow-hidden mb-12 group">
            <img 
              src="https://picsum.photos/seed/casino-gold/1200/600" 
              alt="Hero Banner"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent flex flex-col justify-center px-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="inline-block px-3 py-1 bg-emerald-500 text-black text-xs font-bold rounded-full mb-4 uppercase tracking-widest">
                  Exclusive Welcome Package
                </span>
                <h1 className="text-6xl font-black mb-4 leading-tight">
                  10% CASHBACK <br />
                  <span className="text-emerald-500">EVERY DEPOSIT</span>
                </h1>
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl">
                    <p className="text-zinc-400 text-xs uppercase font-bold">Min Deposit</p>
                    <p className="text-xl font-bold">PHP 50</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl">
                    <p className="text-zinc-400 text-xs uppercase font-bold">Max Deposit</p>
                    <p className="text-xl font-bold">PHP 50,000</p>
                  </div>
                </div>
                <button className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-8 py-4 rounded-2xl transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-emerald-500/20">
                  CLAIM BONUS NOW
                </button>
              </motion.div>
            </div>
          </section>

          {/* Welcome Bonus Package Details */}
          <section className="mb-12">
            <div className="bg-gradient-to-br from-[#111111] to-[#0A0A0A] border border-white/5 rounded-[40px] p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
                    <Gift size={28} />
                  </div>
                  <h2 className="text-3xl font-bold">Welcome Bonus Package</h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-emerald-500">How to Claim</h3>
                      <p className="text-zinc-400">Follow these simple steps to unlock your rewards at Jili17.</p>
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        { step: '01', title: 'Register Account', desc: 'Sign up for a free Jili17 account in seconds.' },
                        { step: '02', title: 'First Deposit', desc: 'Deposit between PHP 50 and PHP 50,000.' },
                        { step: '03', title: 'Get 10% Cashback', desc: 'Receive instant 10% cashback on every deposit you make.' },
                      ].map((item, i) => (
                        <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                          <span className="text-emerald-500 font-mono font-bold">{item.step}</span>
                          <div>
                            <p className="font-bold">{item.title}</p>
                            <p className="text-sm text-zinc-500">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-3xl p-8 border border-white/5">
                    <h3 className="text-xl font-bold mb-6">Terms & Conditions</h3>
                    <ul className="space-y-4 text-sm text-zinc-400">
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>Minimum deposit required to activate bonus is PHP 50.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>Maximum deposit limit per transaction is PHP 50,000.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>10% Cashback is calculated based on the net deposit amount.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>Cashback is credited automatically within 24 hours of the deposit.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>No limit on the total amount of cashback you can earn.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>Standard Jili17 wagering requirements apply (3x turnover).</span>
                      </li>
                    </ul>
                    <button className="w-full mt-8 py-4 border border-emerald-500/30 text-emerald-500 font-bold rounded-2xl hover:bg-emerald-500 hover:text-black transition-all">
                      VIEW FULL TERMS
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Referral Program Section */}
          <section className="mb-12">
            <div className="bg-gradient-to-br from-[#111111] to-[#0A0A0A] border border-white/5 rounded-[40px] p-10 relative overflow-hidden">
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full" />
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
                      <UserIcon size={28} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold">Refer & Earn</h2>
                      <p className="text-zinc-500">Invite your friends and grow your bankroll together.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl px-6 py-3">
                    <span className="text-zinc-400 text-sm font-medium uppercase tracking-wider">Your Referral Code:</span>
                    <span className="text-xl font-black text-emerald-500 tracking-widest">JILI17-LUCKY</span>
                    <button className="p-1 hover:bg-emerald-500/20 rounded-lg transition-all">
                      <Gift size={16} className="text-emerald-500" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white/5 rounded-3xl p-8 border border-white/5 flex items-center gap-6 group hover:border-emerald-500/30 transition-all">
                    <div className="w-20 h-20 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
                      <Coins size={40} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-1">PHP 50 Bonus</h3>
                      <p className="text-zinc-500 text-sm">Instant bonus for every friend who registers and makes their first deposit. (3x Turnover)</p>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-3xl p-8 border border-white/5 flex items-center gap-6 group hover:border-emerald-500/30 transition-all">
                    <div className="w-20 h-20 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
                      <Trophy size={40} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-1">10% Commission</h3>
                      <p className="text-zinc-500 text-sm">Earn 10% of every deposit your referrals make, for a lifetime.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex flex-col md:flex-row items-center justify-between p-6 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-black font-bold">!</div>
                    <p className="text-sm text-zinc-300">
                      There is <span className="text-emerald-500 font-bold">no limit</span> to how many friends you can invite. Start earning today!
                    </p>
                  </div>
                  <button className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-10 py-3 rounded-xl transition-all shadow-lg shadow-emerald-500/20">
                    INVITE FRIENDS
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Games Grid */}
          <section>
            <div className="flex flex-col gap-6 mb-8">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  {selectedCategory === 'all' ? 'Popular Games' : selectedCategory}
                  <span className="text-zinc-600 text-sm font-normal">({filteredGames.length})</span>
                </h2>
                <div className="flex gap-2">
                  <button className="p-2 bg-white/5 rounded-xl hover:bg-white/10 transition-all">
                    <ChevronRight size={20} className="rotate-180" />
                  </button>
                  <button className="p-2 bg-white/5 rounded-xl hover:bg-white/10 transition-all">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>

              {/* Provider Filters */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                <div className="flex items-center gap-2 bg-white/5 p-1 rounded-2xl border border-white/5">
                  {PROVIDERS.map((provider) => (
                    <button
                      key={provider.id}
                      onClick={() => setSelectedProvider(provider.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                        selectedProvider === provider.id
                          ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                          : 'text-zinc-500 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {provider.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredGames.map((game, i) => (
                  <motion.div
                    key={game.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2, delay: i * 0.05 }}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-3 bg-zinc-900">
                      <img 
                        src={game.image} 
                        alt={game.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4 backdrop-blur-sm">
                        <button className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-6 py-2.5 rounded-full transition-all transform translate-y-4 group-hover:translate-y-0">
                          PLAY NOW
                        </button>
                        <button className="text-white text-sm font-medium hover:underline transform translate-y-4 group-hover:translate-y-0 transition-all delay-75">
                          Demo
                        </button>
                      </div>
                      
                      {game.isHot && (
                        <div className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-black px-2 py-1 rounded-md flex items-center gap-1">
                          <Flame size={10} /> HOT
                        </div>
                      )}
                      {game.isNew && (
                        <div className="absolute top-3 left-3 bg-emerald-500 text-black text-[10px] font-black px-2 py-1 rounded-md">
                          NEW
                        </div>
                      )}
                    </div>
                    <h3 className="font-bold text-sm group-hover:text-emerald-500 transition-colors truncate">
                      {game.title}
                    </h3>
                    <p className="text-zinc-500 text-xs">{game.provider}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-20 border-t border-white/5 p-12 bg-[#080808]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <span className="font-bold text-black">J</span>
                </div>
                <span className="font-bold text-xl tracking-tighter">
                  JILI<span className="text-emerald-500">17</span>
                </span>
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-md">
                Jili17 is a licensed online gaming platform dedicated to providing a fair, secure, and entertaining experience for players worldwide. We support responsible gaming.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li className="hover:text-emerald-500 cursor-pointer transition-colors">About Us</li>
                <li className="hover:text-emerald-500 cursor-pointer transition-colors">Terms of Service</li>
                <li className="hover:text-emerald-500 cursor-pointer transition-colors">Privacy Policy</li>
                <li className="hover:text-emerald-500 cursor-pointer transition-colors">Responsible Gaming</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li className="hover:text-emerald-500 cursor-pointer transition-colors">Help Center</li>
                <li className="hover:text-emerald-500 cursor-pointer transition-colors">Live Chat 24/7</li>
                <li className="hover:text-emerald-500 cursor-pointer transition-colors">Contact Us</li>
                <li className="hover:text-emerald-500 cursor-pointer transition-colors">VIP Support</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-zinc-600 text-xs">
              © 2026 Jili17 Casino. All rights reserved. 18+ Only.
            </p>
            <div className="flex items-center gap-8 opacity-30 grayscale">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
