'use client'

import React, { useState } from 'react'
import { Icon } from '@iconify/react'
import { useLanguage } from '@/components/TranslateButton'

interface Circuito {
  id: string
  codigo: string
  nombre: string
  tipo: string
  conductor: string
  proteccion: string
  bocas: string
  potenciaVA: number
  corrienteIb: string
  justificacion: string
  detallePlano: string
  color: string
  badgeBg: string
}

export default function UnifilarDiagram() {
  const { idioma } = useLanguage()
  const isEn = idioma === 'en'
  const [selectedId, setSelectedId] = useState<string>('IUG')
  const [activeTab, setActiveTab] = useState<'diagrama' | 'cuadro'>('diagrama')

  const circuitos: Circuito[] = [
    {
      id: 'IUG',
      codigo: 'IUG • Iluminación',
      nombre: isEn ? 'All House & Exterior Lighting' : 'Toda la Iluminación (Interior y Exterior)',
      tipo: 'IUG',
      conductor: '1,5 mm² + tierra 2,5 mm² (IMSA Plastix CF)',
      proteccion: 'Termomagnética 2x10 A (SICA)',
      bocas: '13 Bocas (8 interior + 5 exterior) y 13 llaves',
      potenciaVA: 780,
      corrienteIb: '3,55 A',
      justificacion: isEn
        ? '13 outlets comply with max 15 outlets per circuit. Load (13 x 60 VA = 780 VA) is well below limits. One trunk line branches at junction box to social and private sectors.'
        : 'Las 13 bocas cumplen el máximo de 15 bocas por circuito y la carga (13 x 60 VA = 780 VA) queda muy por debajo de 20 A. Con 1 circuito de iluminación y 2 de tomas se cumple la variante b) de los 3 circuitos mínimos del manual. Desde el tablero sale una sola línea, que se deriva en una caja de paso hacia el sector social y hacia el sector privado y exterior.',
      detallePlano: isEn
        ? '8 interior ceiling LED fixtures 18W + 5 exterior bidirectional LED GU10 sconces (gallery & front entrance). Commanded by 9 single-pole and 4 two-way switches.'
        : '8 plafones LED de 18W interiores + 5 apliques exteriores bidireccionales GU10 (galería e ingreso). Comandados por 9 llaves simples y 4 llaves de combinación.',
      color: '#10b981',
      badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'TUG1',
      codigo: 'TUG1 • Tomas Social',
      nombre: isEn ? 'Living, Dining & Kitchen Sockets' : 'Tomas de Estar, Comedor y Cocina',
      tipo: 'TUG',
      conductor: '2,5 mm² + tierra 2,5 mm² (IMSA Plastix CF)',
      proteccion: 'Termomagnética 2x16 A 6 kA (SICA)',
      bocas: '7 Bocas + 2 Módulos Fijos',
      potenciaVA: 2200,
      corrienteIb: '10,00 A',
      justificacion: isEn
        ? '15 TUG outlets cannot go on a single circuit: regulation limits to 15 outlets and 2,200 VA per circuit. Divided into 7+8 outlets.'
        : 'Las 15 bocas de TUG no pueden ir en un solo circuito: el manual limita a 15 bocas y 20 A por cañería y fija 2.200 VA por circuito de tomas. Se dividen en 7+8 bocas.',
      detallePlano: isEn
        ? 'Living room (2), dining room (2), and kitchen countertop (3 double sockets + 2 dedicated modules for fixed appliances).'
        : 'Estar (2 tomas), Comedor (2 tomas) y Cocina (3 tomas + 2 módulos para electrodomésticos fijos de mesada).',
      color: '#0ea5e9',
      badgeBg: 'bg-sky-500/10 text-sky-400 border-sky-500/30'
    },
    {
      id: 'TUG2',
      codigo: 'TUG2 • Tomas Privado',
      nombre: isEn ? 'Bedrooms & Bathrooms Sockets' : 'Tomas de Dormitorios y Baños',
      tipo: 'TUG',
      conductor: '2,5 mm² + tierra 2,5 mm² (IMSA Plastix CF)',
      proteccion: 'Termomagnética 2x16 A 6 kA (SICA)',
      bocas: '8 Bocas de Tomas',
      potenciaVA: 2200,
      corrienteIb: '10,00 A',
      justificacion: isEn
        ? 'Second half of general use sockets; separates the kitchen (highest load) from bedrooms and bathrooms.'
        : 'Segunda mitad de las tomas de uso general; separa la cocina (mayor carga) de los dormitorios y baños.',
      detallePlano: isEn
        ? 'Bedroom 1 (3 TUG), Bedroom 2 (3 TUG), Bathroom 1 (1 TUG), Bathroom 2 (1 TUG).'
        : 'Dormitorio 1 (3 tomas), Dormitorio 2 (3 tomas), Baño 1 (1 toma fuera de ducha) y Baño 2 (1 toma fuera de ducha).',
      color: '#38bdf8',
      badgeBg: 'bg-sky-500/10 text-sky-300 border-sky-500/30'
    },
    {
      id: 'TUE1',
      codigo: 'TUE1 • Seguridad & Portón',
      nombre: isEn ? 'Alarm, XVR & Automatic Gate Motor' : 'Central de Alarma, XVR y Motor de Portón',
      tipo: 'TUE',
      conductor: '2,5 mm² + tierra 2,5 mm² (IMSA Plastix CF)',
      proteccion: 'Termomagnética 2x16 A 6 kA (SICA)',
      bocas: '2 Bocas Dedicadas TUE',
      potenciaVA: 3300,
      corrienteIb: '15,00 A',
      justificacion: isEn
        ? 'Loads > 8 A or sensitive security equipment are powered by independent circuit and conduit so security does not depend on general sockets.'
        : 'Cargas individuales mayores a 8 A o equipos sensibles se alimentan por circuito y cañería independientes; así el sistema de seguridad no depende de las tomas de uso general.',
      detallePlano: isEn
        ? 'Socket 1: Central alarm Cem Suri500 + Dahua 4CH XVR + CCTV power supply. Socket 2: SEG CH600 1/3 HP automatic sliding gate motor at front perimeter.'
        : 'Toma 1: Central de alarma Cem Suri500 + XVR Dahua 4 canales + fuente de cámaras. Toma 2: Motor de portón corredizo SEG CH600 1/3 HP en acceso vehicular.',
      color: '#a855f7',
      badgeBg: 'bg-purple-500/10 text-purple-400 border-purple-500/30'
    },
    {
      id: 'TUE2',
      codigo: 'TUE2 • Bomba de Agua',
      nombre: isEn ? 'Water Tank Booster Pump' : 'Bomba Elevadora de Agua (Cisterna/Tanque)',
      tipo: 'TUE',
      conductor: '2,5 mm² + tierra 2,5 mm² (IMSA Plastix CF)',
      proteccion: 'Termomagnética 2x16 A 6 kA (SICA)',
      bocas: '1 Boca Dedicada TUE',
      potenciaVA: 1000,
      corrienteIb: '4,55 A',
      justificacion: isEn
        ? 'Booster pumps are unitary special loads: dedicated circuit ensures motor startup inrush does not affect sockets or security. Automatic 16A Metaplast float switch.'
        : 'El manual cita las bombas elevadoras de agua como ejemplo de carga unitaria de uso especial: la bomba tiene su propio circuito, para que el arranque del motor no afecte a las tomas ni a los equipos de seguridad. Un interruptor flotante automático de 16 A, ubicado en el tanque, conecta y corta la fase de la bomba según el nivel.',
      detallePlano: isEn
        ? 'Bomba periférica 0,5 HP Lüsqtoff CPM150 monofásica 220V + flotante automático de tanque Metaplast 16 A con cable de 1,5 m.'
        : 'Bomba periférica 0,5 HP Lüsqtoff CPM150 monofásica 220V + interruptor flotante automático Metaplast 220V 16 A en tanque de reserva.',
      color: '#f59e0b',
      badgeBg: 'bg-amber-500/10 text-amber-400 border-amber-500/30'
    }
  ]

  const circuitoActivo = circuitos.find((c) => c.id === selectedId) || circuitos[0]

  return (
    <div className="space-y-8">
      {/* CABECERA CON METADATOS OFICIALES Y SELECTOR DE VISTA */}
      <div className="rounded-3xl bg-[#0b1120] border border-slate-800 p-6 sm:p-8 overflow-hidden shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
              <Icon icon="mdi:electric-switch" className="text-2xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {isEn
                    ? 'Single-Line Electrical Diagram & Distribution Board'
                    : 'Diagrama Unifilar & Tablero de Distribución Seccional'}
                </h3>
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-emerald-500/10 text-[#10b981] border border-emerald-500/30">
                  AEA 90364-7-770
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Vivienda 94 m² • Grado MEDIO • Monofásica 220V AC • Potencia Simultánea 6.454 VA (~29 A)
              </p>
            </div>
          </div>

          {/* Selector de Pestaña */}
          <div className="flex items-center bg-slate-900 border border-slate-700/80 rounded-xl p-1 shrink-0">
            <button
              onClick={() => setActiveTab('diagrama')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono transition-all flex items-center gap-1.5 ${
                activeTab === 'diagrama'
                  ? 'bg-gradient-to-r from-[#10b981] to-[#0ea5e9] text-[#020617] shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon icon="mdi:sitemap" className="text-sm" />
              <span>{isEn ? 'Schematic Diagram' : 'Diagrama Unifilar'}</span>
            </button>
            <button
              onClick={() => setActiveTab('cuadro')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono transition-all flex items-center gap-1.5 ${
                activeTab === 'cuadro'
                  ? 'bg-gradient-to-r from-[#10b981] to-[#0ea5e9] text-[#020617] shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon icon="mdi:table-cog" className="text-sm" />
              <span>{isEn ? 'Load Schedule' : 'Cuadro de Cargas'}</span>
            </button>
          </div>
        </div>

        {activeTab === 'diagrama' ? (
          <div className="space-y-6">
            {/* SVG UNIFILAR VECTORIAL CON PROPORCIONES OFICIALES */}
            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 940 380"
                className="w-full min-w-[820px] h-auto font-mono select-none"
                role="img"
                aria-label="Diagrama Unifilar Oficial Vivienda 94m2"
              >
                {/* 1. ACOMETIDA PILAR MONOFÁSICO */}
                <rect x="370" y="8" width="200" height="36" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
                <text x="470" y="24" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="bold">
                  ACOMETIDA MONOFÁSICA 220V
                </text>
                <text x="470" y="36" textAnchor="middle" fill="#10b981" fontSize="9">
                  Caja Medidor Conextube mod. 09022
                </text>

                {/* Línea subterránea 3x6 mm² pilar -> tablero */}
                <line x1="470" y1="44" x2="470" y2="70" stroke="#10b981" strokeWidth="2.5" />
                <text x="480" y="58" fill="#64748b" fontSize="8">
                  Subterráneo 3x6 mm² (12m)
                </text>

                {/* 2. TABLERO PRINCIPAL (DIN 4 MÓDULOS) */}
                <rect x="360" y="70" width="220" height="42" rx="8" fill="#020617" stroke="#10b981" strokeWidth="1.5" />
                <text x="470" y="86" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="bold">
                  TABLERO PRINCIPAL (DIN 4 MÓDULOS)
                </text>
                <text x="470" y="102" textAnchor="middle" fill="#38bdf8" fontSize="9">
                  Termomagnética General 2x32 A Curva C (Schneider)
                </text>

                {/* Línea seccional caño 22mm */}
                <line x1="470" y1="112" x2="470" y2="135" stroke="#10b981" strokeWidth="2.5" />

                {/* 3. TABLERO SECCIONAL (12 MÓDULOS) */}
                <rect x="20" y="135" width="900" height="235" rx="16" fill="#020617" fillOpacity="0.8" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="6 4" />
                <text x="40" y="154" fill="#64748b" fontSize="10" fontWeight="bold">
                  TABLERO SECCIONAL — CAJA PLÁSTICA DE EMBUTIR 12 MÓDULOS
                </text>

                {/* DISYUNTOR DIFERENCIAL 2x40A 30mA EASY9 SCHNEIDER */}
                <rect x="375" y="160" width="190" height="42" rx="8" fill="#0f172a" stroke="#ef4444" strokeWidth="1.5" />
                <text x="470" y="176" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="bold">
                  DISYUNTOR DIFERENCIAL (RCD)
                </text>
                <text x="470" y="192" textAnchor="middle" fill="#f8fafc" fontSize="9">
                  2x40 A • 30 mA Easy9 Schneider
                </text>

                {/* Puesta a Tierra (Jabalina 5/8 x 1.5m) */}
                <g transform="translate(45, 170)">
                  <rect width="130" height="34" rx="6" fill="#052e16" stroke="#10b981" strokeWidth="1" />
                  <text x="65" y="15" textAnchor="middle" fill="#86efac" fontSize="9" fontWeight="bold">
                    PUESTA A TIERRA (PAT)
                  </text>
                  <text x="65" y="27" textAnchor="middle" fill="#4ade80" fontSize="8">
                    Jabalina 5/8&quot; x 1,5m Genrod
                  </text>
                </g>

                {/* PEINE DE DISTRIBUCIÓN HORIZONTAL */}
                <line x1="100" y1="215" x2="840" y2="215" stroke="#334155" strokeWidth="3" />
                <line x1="470" y1="202" x2="470" y2="215" stroke="#10b981" strokeWidth="2.5" />

                {/* 5 CIRCUITOS SECCIONALES VERTICALES */}
                {circuitos.map((c, i) => {
                  const posX = 110 + i * 165
                  const isSelected = selectedId === c.id

                  return (
                    <g
                      key={c.id}
                      onClick={() => setSelectedId(c.id)}
                      className="cursor-pointer transition-all"
                    >
                      {/* Línea bajada */}
                      <line x1={posX} y1="215" x2={posX} y2="235" stroke={c.color} strokeWidth="2" />

                      {/* Caja Termomagnética individual */}
                      <rect
                        x={posX - 72}
                        y="235"
                        width="144"
                        height="58"
                        rx="8"
                        fill={isSelected ? '#0f172a' : '#030712'}
                        stroke={isSelected ? c.color : '#334155'}
                        strokeWidth={isSelected ? 2.5 : 1}
                      />

                      <text x={posX} y="252" textAnchor="middle" fill={c.color} fontSize="10" fontWeight="bold">
                        {c.id}
                      </text>
                      <text x={posX} y="267" textAnchor="middle" fill="#f8fafc" fontSize="9" fontWeight="bold">
                        {c.proteccion.split('(')[0]}
                      </text>
                      <text x={posX} y="281" textAnchor="middle" fill="#94a3b8" fontSize="8">
                        {c.potenciaVA} VA • {c.conductor.split('+')[0]}
                      </text>

                      {/* Flecha hacia carga */}
                      <line x1={posX} y1="293" x2={posX} y2="315" stroke={c.color} strokeWidth="1.5" strokeDasharray="3 2" />
                      <circle cx={posX} cy="320" r="4" fill={c.color} />
                      <text x={posX} y="338" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontWeight="bold">
                        {c.id === 'IUG' ? '13 Bocas Ilum.' :
                         c.id === 'TUG1' ? '7 Bocas Social' :
                         c.id === 'TUG2' ? '8 Bocas Priv.' :
                         c.id === 'TUE1' ? 'Alarma + Portón' : 'Bomba 0,5 HP'}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>

            {/* INSPECTOR DETALLADO DEL CIRCUITO SELECCIONADO */}
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full border ${circuitoActivo.badgeBg}`}>
                    {circuitoActivo.codigo}
                  </span>
                  <h4 className="text-base font-bold text-white">
                    {circuitoActivo.nombre}
                  </h4>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="text-slate-400">Potencia de cálculo:</span>
                  <span className="text-white font-bold">{circuitoActivo.potenciaVA} VA</span>
                  <span className="text-emerald-400 font-bold">({circuitoActivo.corrienteIb})</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Protección Termomagnética</span>
                  <span className="text-white font-bold">{circuitoActivo.proteccion}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Conductor de Línea + Tierra</span>
                  <span className="text-amber-300 font-bold">{circuitoActivo.conductor}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Bocas / Cargas Asignadas</span>
                  <span className="text-sky-300 font-bold">{circuitoActivo.bocas}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
                <div>
                  <strong className="text-slate-400 font-mono uppercase text-[10px] block mb-0.5">Justificación Técnica según Manual AEA:</strong>
                  {circuitoActivo.justificacion}
                </div>
                <div className="pt-2 border-t border-slate-800/60">
                  <strong className="text-slate-400 font-mono uppercase text-[10px] block mb-0.5">Distribución en el Plano:</strong>
                  {circuitoActivo.detallePlano}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* TABLA OFICIAL DE CUADRO DE CARGAS DEL PRESUPUESTO */
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#030712] p-4 sm:p-6">
            <table className="w-full text-left text-xs border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-mono text-[10px] uppercase">
                  <th className="py-2.5 px-3">Circuito</th>
                  <th className="py-2.5 px-3">Alimenta</th>
                  <th className="py-2.5 px-3">Conductor</th>
                  <th className="py-2.5 px-3">Protección</th>
                  <th className="py-2.5 px-3 text-right">Potencia (VA)</th>
                  <th className="py-2.5 px-3 text-right">Corriente Ib</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40 font-mono">
                {circuitos.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3 px-3 font-bold text-[#10b981]">{c.id}</td>
                    <td className="py-3 px-3 font-sans text-slate-200">{c.nombre}</td>
                    <td className="py-3 px-3 text-amber-300">{c.conductor.split('(')[0]}</td>
                    <td className="py-3 px-3 text-slate-300">{c.proteccion.split('(')[0]}</td>
                    <td className="py-3 px-3 text-right font-bold text-white">{c.potenciaVA} VA</td>
                    <td className="py-3 px-3 text-right text-emerald-400 font-bold">{c.corrienteIb}</td>
                  </tr>
                ))}
                <tr className="bg-slate-900/60 font-bold text-white">
                  <td className="py-3 px-3 text-sky-400">General</td>
                  <td className="py-3 px-3 font-sans">Toda la vivienda (Acometida Pilar - Tablero)</td>
                  <td className="py-3 px-3 text-amber-300">Subterráneo 3 x 6 mm²</td>
                  <td className="py-3 px-3 text-slate-300">Diferencial 2x40A 30mA + Térmica 2x32A</td>
                  <td className="py-3 px-3 text-right text-sky-400 font-black">6.454 VA</td>
                  <td className="py-3 px-3 text-right text-sky-400 font-black">~29,3 A</td>
                </tr>
              </tbody>
            </table>

            <div className="mt-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 space-y-1.5 font-mono">
              <div className="text-[#10b981] font-bold uppercase text-[11px]">
                Fórmula de Potencia Máxima Simultánea Aplicada (Sección 3 del Presupuesto):
              </div>
              <p className="text-slate-400 leading-relaxed font-sans text-xs">
                IUG: 13 x 60 VA x 2/3 = 520 VA + TUG: 2 x 2.200 = 4.400 VA + TUE1: 3.300 VA + TUE2 (Bomba): 1.000 VA = 
                <strong className="text-white"> 9.220 VA</strong>. Aplicando coeficiente de simultaneidad 0,7: 
                <strong className="text-emerald-400"> 9.220 VA x 0,7 = 6.454 VA</strong>, equivalente a unos <strong className="text-white">29,3 A a 220 V</strong>. 
                Por esta razón se adopta cable de acometida de <strong className="text-white">6 mm²</strong> y llave general de <strong className="text-white">32 A</strong>.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
