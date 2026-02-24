/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  Search, 
  ShoppingCart, 
  User, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Minus, 
  Check, 
  ChevronDown,
  Instagram,
  Facebook,
  Youtube,
  MessageCircle,
  Gift,
  Zap,
  Truck,
  ShieldCheck,
  Ban,
  Hourglass
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Recreating the "Capilaria" logo with a highly professional and elegant SVG
const Logo = () => (
  <div className="flex items-center justify-center">
    <svg 
      viewBox="0 0 300 100" 
      className="h-14 md:h-16 lg:h-20 w-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Sophisticated Champagne Gold Gradient */}
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C5A059" />
          <stop offset="40%" stopColor="#E8D092" />
          <stop offset="60%" stopColor="#E8D092" />
          <stop offset="100%" stopColor="#A67C37" />
        </linearGradient>
        
        <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A67C37" />
          <stop offset="50%" stopColor="#E8D092" />
          <stop offset="100%" stopColor="#C5A059" />
        </linearGradient>
      </defs>
      
      {/* Triple Arc Symbol - Elegant and thin */}
      <g transform="translate(148, 42) rotate(-15)">
        <path 
          d="M -28 0 A 28 28 0 0 1 0 -28" 
          stroke="url(#arcGradient)" 
          strokeWidth="2" 
          strokeLinecap="round" 
          fill="none" 
          className="opacity-90"
        />
        <path 
          d="M -38 6 A 38 38 0 0 1 6 -32" 
          stroke="url(#arcGradient)" 
          strokeWidth="2" 
          strokeLinecap="round" 
          fill="none" 
          className="opacity-70"
        />
        <path 
          d="M -48 12 A 48 48 0 0 1 12 -36" 
          stroke="url(#arcGradient)" 
          strokeWidth="2" 
          strokeLinecap="round" 
          fill="none" 
          className="opacity-50"
        />
      </g>

      {/* Main Text - Elegant Sans-Serif */}
      <text 
        x="150" 
        y="75" 
        textAnchor="middle"
        fontSize="58" 
        fontWeight="400" 
        fill="url(#goldGradient)"
        letterSpacing="-1.5"
        style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '-0.03em' }}
      >
        Capilaria
      </text>
      
      {/* Dots for the 'i's */}
      <circle cx="148" cy="48" r="4.5" fill="url(#goldGradient)" />
      <circle cx="237" cy="48" r="4.5" fill="url(#goldGradient)" />
    </svg>
  </div>
);

const AnnouncementBar = () => {
  const messages = [
    "Parcele sua compra em até 12x",
    "Envio de 2 a 5 dias úteis"
  ];

  // Duplicating messages to ensure a seamless loop
  const duplicatedMessages = [...messages, ...messages, ...messages, ...messages, ...messages, ...messages];

  return (
    <div className="bg-[#8BD1C7] text-white py-2 overflow-hidden relative">
      <div className="scrolling-text flex gap-8 md:gap-16 items-center w-max">
        {duplicatedMessages.map((msg, i) => (
          <div key={i} className="flex items-center gap-2 text-[10px] md:text-xs font-bold tracking-widest uppercase shrink-0">
            {msg.includes("Parcele") ? (
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
              </svg>
            ) : (
              <Truck size={14} />
            )}
            <span>{msg}</span>
            <span className="mx-4 opacity-50">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-[#F3F3F3] border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-slate-50 rounded-full md:hidden">
            <Menu size={24} />
          </button>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-brand-teal transition-colors">Cabelo</a>
            <a href="#" className="hover:text-brand-teal transition-colors">Rosto</a>
            <a href="#" className="hover:text-brand-teal transition-colors">Dispositivos</a>
            <a href="#" className="hover:text-brand-teal transition-colors">Kits e Conjuntos</a>
          </nav>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2">
          <Logo />
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <button className="p-2 hover:bg-slate-50 rounded-full">
            <Search size={20} className="text-slate-600" />
          </button>
          <button className="hidden md:block p-2 hover:bg-slate-50 rounded-full">
            <User size={20} className="text-slate-600" />
          </button>
          <button className="p-2 hover:bg-slate-50 rounded-full relative">
            <ShoppingCart size={20} className="text-slate-600" />
          </button>
        </div>
      </div>
    </header>
  );
};

const ProductSection = () => {
  const [selectedColor, setSelectedColor] = useState('Preto');
  const [activeImage, setActiveImage] = useState(0);

  const colors = [
    { name: 'Preto', hex: '#000000', price: 'R$ 57,90', oldPrice: 'R$ 178,00' },
    { name: 'Castanho Escuro', hex: '#23170F', price: 'R$ 57,90', oldPrice: 'R$ 178,00' },
    { name: 'Castanho Médio', hex: '#3D2B1F', price: 'R$ 57,90', oldPrice: 'R$ 178,00' },
    { name: 'Castanho', hex: '#4B3621', price: 'R$ 57,90', oldPrice: 'R$ 178,00' },
    { name: 'Castanho Claro', hex: '#6F4E37', price: 'R$ 57,90', oldPrice: 'R$ 178,00' },
    { name: 'Castanho Avermelhado', hex: '#5C321D', price: 'R$ 57,90', oldPrice: 'R$ 178,00' },
    { name: 'Ruivo', hex: '#912E2E', price: 'R$ 57,90', oldPrice: 'R$ 178,00' },
    { name: 'Loiro Médio', hex: '#D6C9C2', price: 'R$ 57,90', oldPrice: 'R$ 178,00' },
    { name: 'Loiro', hex: '#C29D5D', price: 'R$ 57,90', oldPrice: 'R$ 178,00' },
    { name: 'Loiro Claro', hex: '#F5F5DC', price: 'R$ 57,90', oldPrice: 'R$ 178,00' },
    { name: 'Grisalho', hex: '#A9A9A9', price: 'R$ 57,90', oldPrice: 'R$ 178,00' },
  ];

  const images = [
    "https://i.ibb.co/B25L2vtp/Antes.png",
    "https://i.ibb.co/j9Hnp6Sf/Antes-1.png",
    "https://i.ibb.co/9k8Fx5wv/Antes-2.png",
    "https://i.ibb.co/bMv5s4XJ/Antes-3.png",
    "https://i.ibb.co/YFpDqygB/Antes-4.png",
    "https://i.ibb.co/VpPCtdWc/Antes-5.png",
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square bg-slate-50 rounded-2xl overflow-hidden group">
            <img 
              src={images[activeImage]} 
              alt="Capilaria Product" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <button 
              onClick={() => setActiveImage(prev => (prev === 0 ? images.length - 1 : prev - 1))}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center bg-black/30 hover:bg-black/50 text-white rounded-full transition-all z-10 md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              onClick={() => setActiveImage(prev => (prev === images.length - 1 ? 0 : prev + 1))}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center bg-black/30 hover:bg-black/50 text-white rounded-full transition-all z-10 md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronRight size={16} />
            </button>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 product-gallery-scrollbar">
            {images.map((img, i) => (
              <button 
                key={i}
                onClick={() => setActiveImage(i)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${activeImage === i ? 'border-brand-teal scale-95' : 'border-transparent'}`}
              >
                <img src={img} alt={`Thumb ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill="#3BB3A2" className="text-brand-teal" />
            ))}
            <span className="text-xs text-slate-500 ml-2">4.89 / 5 ( 875 avaliações )</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-brand-teal-dark leading-tight mb-4">
            Maquiagem capilar em pó Capilaria™ - PAGUE 1 LEVE 2 🔥 ÚLTIMO DIA DA OFERTA.
          </h1>

          <div className="space-y-1 mb-6">
            <span className="text-slate-400 line-through text-sm">R$ 178,00</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-[#36B376]">R$ 57,90</span>
            </div>
            <p className="text-sm text-slate-600">Em até 12x de R$ 6,56 no cartão.</p>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#D12F2F] text-white flex items-center justify-center text-xs font-bold">1</div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Toque na sua cor</p>
              </div>
              <span className="text-sm font-bold italic text-[#D12F2F]">{selectedColor}</span>
            </div>
            
            <div className="grid grid-cols-4 gap-4">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`relative w-12 h-12 rounded-full transition-all flex items-center justify-center group`}
                >
                  <div 
                    className={`w-full h-full rounded-full shadow-md border-2 transition-all ${selectedColor === color.name ? 'border-[#D12F2F] scale-110' : 'border-white hover:scale-105'}`}
                    style={{ backgroundColor: color.hex }}
                  />
                  {selectedColor === color.name && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <Check size={20} className="text-white drop-shadow-md" strokeWidth={3} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <a 
              href="https://seguro.lojabellure.com.br/r/9NX7BR9GF8"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-brand-teal hover:bg-brand-teal-dark text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-brand-teal/20 flex items-center justify-center gap-2"
            >
              <ShoppingCart size={20} />
              Adquirir com garantia
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 space-y-16">
        {/* Section 1 */}
        <div className="text-center md:text-left space-y-4">
          <h2 className="text-2xl font-bold text-slate-800">Retoque de raiz rápido e natural</h2>
          <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
            O Capilaria <span className="font-bold">cobre instantaneamente os fios brancos</span>, com apenas uma aplicação. Sem tinta, sem química agressiva e sem precisar ir ao salão! Perfeito para quem vê os cabelos brancos aparecendo enquanto a raiz cresce.
          </p>
          <div className="max-w-2xl mx-auto md:mx-0 overflow-hidden rounded-lg">
            <img 
              src="https://i.ibb.co/vx6Ddfrq/Design-sem-nome-18.png" 
              alt="Retoque de raiz" 
              className="w-full h-auto object-cover" 
              referrerPolicy="no-referrer" 
            />
          </div>
        </div>

        {/* Section 2 */}
        <div className="text-center md:text-left space-y-4">
          <h2 className="text-2xl font-bold text-slate-800">Aplicação fácil e precisa com design exclusivo</h2>
          <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
            O formato em potinho compacto com esponja aplicadora integrada garante uma aplicação prática e precisa, sem sujeira e sem esforço, em menos de 1 minuto. Basta pressionar a esponja no produto e aplicar diretamente nos fios. <span className="font-bold">Ideal para retoques rápidos</span>, mesmo na correria do dia a dia.
          </p>
          <div className="max-w-2xl mx-auto md:mx-0 overflow-hidden rounded-lg">
            <img 
              src="https://i.ibb.co/v4MpVF0W/Design-sem-nome-19.png" 
              alt="Aplicação fácil" 
              className="w-full h-auto object-cover" 
              referrerPolicy="no-referrer" 
            />
          </div>
        </div>

        {/* Section 3 */}
        <div className="text-center space-y-4">
          <h2 className="text-xl font-bold text-slate-800">Resultado natural</h2>
          <p className="text-xs md:text-sm text-slate-500 leading-relaxed max-w-2xl mx-auto">
            A fórmula do Capilaria <span className="font-bold">se adapta ao tom dos fios</span>, evitando um aspecto artificial ou marcado. Proporciona cobertura natural e uniforme, livre de falhas e manchas.
          </p>
        </div>

        {/* Section 4 */}
        <div className="text-center space-y-6">
          <h2 className="text-2xl font-bold text-slate-800">Perfeito para retocar a raiz entre colorações</h2>
          <p className="text-xs md:text-sm text-slate-500 leading-relaxed max-w-3xl mx-auto">
            Este produto é ideal para cobrir os fios brancos que aparecem enquanto seu cabelo cresce entre uma coloração e outra. Ele fortalece os fios, mantém a cor vibrante e reduz a necessidade de usar tintura com frequência, diminuindo a química.
          </p>
          <div className="flex justify-center gap-16 md:gap-32">
            <div className="flex flex-col items-center gap-2">
              <Ban size={32} className="text-slate-400" strokeWidth={1.5} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Sem Cheiro</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Hourglass size={32} className="text-slate-400" strokeWidth={1.5} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Sem Amônia</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const BannerMiddle = () => (
  <div className="bg-[#8FD1C5] py-4 text-center text-white px-4">
    <p className="text-xs md:text-sm font-bold">
      Livre de química, amônia e cheiros fortes, cobre o cabelo branco sem danificar ou causar alergias
    </p>
  </div>
);

const Portability = () => (
  <section className="py-16 px-4 text-center max-w-4xl mx-auto space-y-6">
    <h2 className="text-2xl md:text-3xl font-bold text-slate-800">Leve e Portátil, ideal para levar na bolsa.</h2>
    <p className="text-xs md:text-sm text-slate-500 leading-relaxed max-w-3xl mx-auto">
      Com <span className="font-bold">design compacto e discreto</span>, é o tipo de produto que vai com você para o trabalho, viagem ou qualquer lugar. Tenha sempre à mão uma solução de beleza instantânea.
    </p>
    <div className="max-w-2xl mx-auto">
      <img src="https://i.ibb.co/N6mx6MSC/Design-sem-nome-20.png" alt="Portable" className="rounded-xl shadow-lg w-full" referrerPolicy="no-referrer" />
    </div>
  </section>
);

const Rejuvenation = () => (
  <section className="py-16 px-4 text-center space-y-8">
    <div className="max-w-4xl mx-auto space-y-4">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-800">Rejuvenesça em segundos</h2>
      <p className="text-xs md:text-sm text-slate-500 leading-relaxed max-w-3xl mx-auto">
        Basta uma passada para transformar sua aparência e cobrir os fios grisalhos. Em poucos segundos, você recupera aquele visual mais jovem, leve e confiante — tudo isso sem salão e sem complicação.
      </p>
    </div>
    <p className="font-bold text-slate-600 italic text-xs md:text-sm">
      Economize tempo e dinheiro sem abrir mão de um visual profissional!!
    </p>
  </section>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Como disfarçar cabelo branco com Capilaria?",
      a: "Basta passar a maquiagem Capilaria diretamente sobre a raiz ou fios brancos que deseja cobrir. O pente integrado ajuda a distribuir o produto uniformemente."
    },
    {
      q: "Quanto tempo dura a cobertura dos fios brancos?",
      a: "A cobertura dura até a próxima lavagem com shampoo. É resistente ao suor e toques leves."
    },
    {
      q: "Quem tem alergia a tintas pode usar o Capilaria?",
      a: "Sim! Nossa fórmula é hipoalergênica e não contém amônia ou oxidantes, sendo segura para couros cabeludos sensíveis."
    }
  ];

  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <h2 className="text-2xl font-bold text-center mb-10">Perguntas Frequentes</h2>
      <div className="space-y-0 border-t border-slate-100">
        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-slate-100">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center gap-4 p-4 text-left hover:bg-slate-50 transition-colors"
            >
              <div className="w-5 h-5 rounded-full border border-slate-300 flex items-center justify-center shrink-0">
                <Check size={10} className="text-slate-400" />
              </div>
              <span className="text-xs md:text-sm font-medium text-slate-700 flex-1">{faq.q}</span>
              <ChevronDown size={16} className={`text-slate-400 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 pt-0 pl-14 text-slate-500 text-xs leading-relaxed">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    { 
      name: "Natália Andrade", 
      date: "22/02/2026", 
      text: "Testei e aprovei, muito prático de usar, não sai do cabelo com água muitooo bom.", 
      rating: 5,
      images: ["https://i.ibb.co/fV3bvXYj/8397881046.webp"]
    },
    { 
      name: "Lidiane De Souza", 
      date: "20/02/2026", 
      text: "O produto é maravilhoso, super funcional! Fácil de usar, prático e ainda ajuda a dar uma alinhada. Comprei pra minha tia ela gostou muito", 
      rating: 5,
      images: ["https://i.ibb.co/BVd9p6bx/8977784005.webp", "https://i.ibb.co/rK26qC62/2459801646.webp"]
    },
    { 
      name: "Rose Moretti", 
      date: "18/02/2026", 
      text: "Gosto bastante gente ficou ótimo em mim, olha esse resultado que incrível.", 
      rating: 5,
      images: ["https://i.ibb.co/BHCPwVyz/1848316185.webp"]
    },
    { 
      name: "Mariana Costa", 
      date: "15/02/2026", 
      text: "Chegou super rápido! A cor castanho escuro ficou perfeita no meu cabelo. Recomendo demais.", 
      rating: 5,
      images: ["https://i.ibb.co/cXKBpxCD/1790085777.webp", "https://i.ibb.co/fdGvcqpX/9453347262.webp", "https://i.ibb.co/jZr4Qjf8/8554024165.webp"]
    },
    { 
      name: "Cláudia Silva", 
      date: "12/02/2026", 
      text: "Praticidade é a palavra! Carrego na bolsa e uso sempre que preciso de um retoque rápido.", 
      rating: 4,
      images: ["https://i.ibb.co/7dsgJRNq/2738752161.webp"]
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-12">Avaliações de Clientes</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-slate-50 p-6 rounded-2xl flex flex-col items-center justify-center text-center">
            <div className="text-4xl font-bold text-brand-teal mb-2">4.89</div>
            <div className="flex gap-1 mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#3BB3A2" className="text-brand-teal" />)}
            </div>
            <div className="text-xs text-slate-500">Baseado em 875 avaliações</div>
          </div>
          
          <div className="md:col-span-2 bg-slate-50 p-6 rounded-2xl space-y-2">
            {[5, 4, 3, 2, 1].map((star) => {
              const counts: Record<number, { count: number, percent: string }> = {
                5: { count: 790, percent: '90%' },
                4: { count: 75, percent: '8.5%' },
                3: { count: 8, percent: '1%' },
                2: { count: 2, percent: '0.5%' },
                1: { count: 0, percent: '0%' }
              };
              return (
                <div key={star} className="flex items-center gap-4 text-xs">
                  <span className="w-4">{star}★</span>
                  <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-teal" style={{ width: counts[star].percent }}></div>
                  </div>
                  <span className="w-8 text-slate-400">{counts[star].count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          {reviews.map((rev, i) => (
            <div key={i} className="border-b border-slate-100 pb-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-teal/10 rounded-full flex items-center justify-center text-brand-teal font-bold">
                    {rev.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{rev.name}</div>
                    <div className="flex gap-0.5">
                      {[...Array(rev.rating)].map((_, i) => <Star key={i} size={10} fill="#3BB3A2" className="text-brand-teal" />)}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400">{rev.date}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">{rev.text}</p>
              {rev.images && rev.images.length > 0 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {rev.images.map((img, idx) => (
                    <img 
                      key={idx} 
                      src={img} 
                      alt={`Review ${i} image ${idx}`} 
                      className="w-20 h-20 rounded-lg object-cover border border-slate-100"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button className="bg-brand-teal text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-brand-teal-dark transition-colors">
            Escrever uma avaliação
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#8BD1C7] text-[#C6E8E4] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white">Receba nossas dicas, novidades e ofertas!</h3>
            <p className="text-sm opacity-90">Inscreva-se em nossa newsletter para saber das ofertas antes de todo mundo!</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="E-mail" 
                className="flex-1 bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-800 focus:outline-none focus:border-brand-teal"
              />
              <button className="bg-brand-teal text-white p-2 rounded-lg hover:bg-brand-teal-dark transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="flex gap-4">
              <Instagram size={20} className="hover:text-white cursor-pointer transition-colors" />
              <Facebook size={20} className="hover:text-white cursor-pointer transition-colors" />
              <Youtube size={20} className="hover:text-white cursor-pointer transition-colors" />
              <MessageCircle size={20} className="hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-white">Ajuda</h3>
            <ul className="space-y-3 text-sm opacity-90">
              <li><a href="#" className="hover:text-white transition-colors">Rastrear Pedido</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fale Conosco</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Artigos Bela Cuidados</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-white">Loja</h3>
            <ul className="space-y-3 text-sm opacity-90">
              <li><a href="#" className="hover:text-white transition-colors">Termos de Serviço</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Política de Reembolso</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Política de Frete e Entrega</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-white">Fale Conosco</h3>
            <ul className="space-y-4 text-sm opacity-90">
              <li className="flex items-center gap-2">
                <MessageCircle size={16} />
                <span>WhatsApp: (91) 93250-2906</span>
              </li>
              <li className="flex items-center gap-2">
                <User size={16} />
                <span>suporte@capilaria.com</span>
              </li>
              <li className="pt-4">
                <div className="font-bold text-white mb-1 text-sm">Horário de Atendimento:</div>
                <div className="text-xs">Segunda à Sexta: 08h às 18h</div>
                <div className="text-xs">Sábados: 08h às 12h</div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-4 items-center grayscale brightness-0 invert opacity-70">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
          </div>
          <div className="text-[10px] font-medium text-center md:text-right">
            © 2026 PRIMECORE NEGÓCIOS DIGITAIS LTDA CNPJ: 18.475.776/0001-23
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      <main className="flex-grow">
        <ProductSection />
        <Features />
        <BannerMiddle />
        <Portability />
        <Rejuvenation />
        <FAQ />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}
