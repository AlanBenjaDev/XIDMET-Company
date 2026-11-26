'use client'

import React, { useState } from 'react'
import { Icon } from '@iconify/react'

type StepType = 'all' | '1' | '2' | '3'

interface RoomInfo {
  id: string
  name: string
  step: '1' | '2' | '3' | 'support'
  stepNumber?: number
  level: string
  responsible: string
  route: string
  destination: string
  criticalNotice?: string
  description: string
  type: string
}

const ROOM_DATA: Record<string, RoomInfo> = {
  aula11: {
    id: 'aula11',
    name: 'Aula de Comunicaciones (Subsuelo)',
    step: '1',
    stepNumber: 1,
    level: 'Nivel Subsuelo (Frente a 5to C)',
    responsible: 'Joaquin Ferreyra y Maximo Ceballos',
    route: 'Salida al Pasillo Central del subsuelo, avance continuo hacia la rampa.',
    destination: 'Playón de Educación Física (Afueras del colegio)',
    criticalNotice: 'Despeje inicial prioritario del subsuelo. Joaquin Ferreyra y Maximo Ceballos guiaron la salida en orden.',
    description: 'Espacio académico ubicado en el subsuelo, situado exactamente al frente del Aula de 5to C. Inicia el protocolo de evacuación coordinada.',
    type: 'Sector Académico • Subsuelo'
  },
  aula5toC: {
    id: 'aula5toC',
    name: 'Aula de 5to C (Subsuelo)',
    step: '2',
    stepNumber: 2,
    level: 'Nivel Subsuelo (Frente a Comunicaciones)',
    responsible: 'Federico Sanchez y Alan Andrada',
    route: 'Incorporación al Pasillo Central tras el paso de Comunicaciones, avance por eje central hacia la rampa.',
    destination: 'Playón de Educación Física (Afueras del colegio)',
    criticalNotice: 'Federico Sanchez y Alan Andrada evacuaron a los alumnos de 5to, coordinando la columna por la derecha.',
    description: 'Aula ubicada en el subsuelo, ubicada una al frente de la otra con el Aula de Comunicaciones a lo largo del pasillo central.',
    type: 'Sector Académico • Subsuelo'
  },
  laboratorio: {
    id: 'laboratorio',
    name: 'Laboratorio (Subsuelo)',
    step: '2',
    stepNumber: 2,
    level: 'Nivel Subsuelo (Debajo de 5to C)',
    responsible: 'Alumnos de 7mo Año (A cargo del simulacro) & Mia Rodriguez',
    route: 'Salida hacia el Pasillo Central y avance fluido hacia el pie de la rampa.',
    destination: 'Playón de Educación Física (Afueras del colegio)',
    criticalNotice: 'En el laboratorio no había nadie porque los alumnos de 7mo año éramos quienes estábamos realizando el simulacro de evacuación. Mia Rodriguez evacuó a las de Limpieza.',
    description: 'Sector de laboratorio en subsuelo. No contaba con ocupantes porque los alumnos de 7mo año estábamos a cargo de la coordinación del simulacro. Mia Rodriguez evacuó al personal de limpieza de sanitarios y dependencias.',
    type: 'Laboratorio & Limpieza • Subsuelo'
  },
  direccion: {
    id: 'direccion',
    name: 'Dirección y Secretaría (Planta Alta)',
    step: '3',
    stepNumber: 3,
    level: 'Ubicada Arriba (Nivel Superior / Planta Alta)',
    responsible: 'Ignacio Gonzales (Control de pasillo) y Personal Directivo',
    route: 'Salida directa al exterior tras la confirmación de subsuelo despejado.',
    destination: 'Playón de Educación Física (Afueras del colegio)',
    criticalNotice: 'Ignacio Gonzales controló minuciosamente que no quede nadie en el pasillo del subsuelo para proceder a evacuar a los de Dirección y Secretaría.',
    description: 'Bloque administrativo ubicado arriba (en el nivel superior frente al desemboque de la rampa). Su evacuación se ejecutó una vez que Ignacio Gonzales corroboró el despeje total del subsuelo.',
    type: 'Administración • Planta Alta (Arriba)'
  },
  rampa: {
    id: 'rampa',
    name: 'Rampa de Evacuación (Dobla y Sigue Subiendo)',
    step: 'support',
    level: 'Vía de Ascenso: Subsuelo a Planta Alta y Exterior',
    responsible: 'Brigada de Evacuación Estudiantil e Institucional',
    route: 'Pasillo hacia la rampa, asciende desde el subsuelo, dobla y continúa subiendo hacia las afueras.',
    destination: 'Playón de Educación Física (Afueras del colegio)',
    criticalNotice: 'La rampa no termina al costado: dobla y sigue subiendo hacia el exterior. Mantener siempre la derecha.',
    description: 'Eje estructural de desocupación. Conecta el subsuelo con la planta alta frente a Secretaría, dobla en switchback y continúa su ascenso hacia el Playón de Educación Física.',
    type: 'Eje Primario de Desalojo'
  },
  cuelloBotella: {
    id: 'cuelloBotella',
    name: 'Desemboque Frente a Secretaría (Zona Crítica)',
    step: 'support',
    level: 'Intersección frente a Dirección / Inicio de Rampa',
    responsible: 'Ignacio Gonzales / Brigada',
    route: 'Tránsito fluido y continuo sin detenciones.',
    destination: 'Playón de Educación Física (Afueras del colegio)',
    criticalNotice: 'ZONA DE NO DETENCIÓN: Terminantemente prohibido frenarse o congregarse en este desemboque.',
    description: 'Giro neurálgico donde el pasillo de subsuelo se encuentra frente a Secretaría y conecta con la rampa de subida.',
    type: 'Punto Crítico Neurálgico'
  }
}

export default function EvacuationMap() {
  const [activeStep, setActiveStep] = useState<StepType>('all')
  const [selectedRoom, setSelectedRoom] = useState<RoomInfo>(ROOM_DATA.aula11)
  const [showEquipment, setShowEquipment] = useState(true)
  const [showFlow, setShowFlow] = useState(true)
  const [showBottleneckAlert, setShowBottleneckAlert] = useState(true)

  const isHighlighted = (step: '1' | '2' | '3' | 'support') => {
    if (activeStep === 'all') return true
    return activeStep === step || step === 'support'
  }

  return (
    <div className="w-full bg-[#080d1a] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
      {/* BARRA SUPERIOR DE CONTROL DEL MAPA */}
      <div className="p-5 sm:p-6 bg-[#0a1122] border-b border-slate-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-400">
              Esquema Vectorial CAD • Subsuelo & Nivel Superior
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Plano Táctico de Evacuación Escalonada
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Aulas de Comunicaciones y 5to C en subsuelo (frente a frente) • Laboratorio • Dirección y Secretaría arriba • Rampa que dobla y sigue subiendo.
          </p>
        </div>

        {/* SELECTOR DE PASO / FASE */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-900/90 rounded-2xl border border-slate-700/80">
          <button
            onClick={() => setActiveStep('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeStep === 'all'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Todos los Sectores
          </button>
          <button
            onClick={() => {
              setActiveStep('1')
              setSelectedRoom(ROOM_DATA.aula11)
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeStep === '1'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-slate-950/20 text-[10px] flex items-center justify-center font-black">
              1
            </span>
            Paso 1: Aula Comunicaciones
          </button>
          <button
            onClick={() => {
              setActiveStep('2')
              setSelectedRoom(ROOM_DATA.aula5toC)
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeStep === '2'
                ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-slate-950/20 text-[10px] flex items-center justify-center font-black">
              2
            </span>
            Paso 2: 5to C y Laboratorio
          </button>
          <button
            onClick={() => {
              setActiveStep('3')
              setSelectedRoom(ROOM_DATA.direccion)
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeStep === '3'
                ? 'bg-sky-400 text-slate-950 shadow-md shadow-sky-400/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-slate-950/20 text-[10px] flex items-center justify-center font-black">
              3
            </span>
            Paso 3: Dirección y Secretaría (Arriba)
          </button>
        </div>
      </div>

      {/* TOGGLES RÁPIDOS DE CAPAS */}
      <div className="px-5 py-2.5 bg-[#070b16] border-b border-slate-800/60 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-3">
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer select-none hover:text-white transition-colors">
            <input
              type="checkbox"
              checked={showFlow}
              onChange={(e) => setShowFlow(e.target.checked)}
              className="accent-emerald-500 rounded cursor-pointer"
            />
            <span className="font-mono text-[11px] font-semibold">Flechas de Flujo Dinámico</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer select-none hover:text-white transition-colors">
            <input
              type="checkbox"
              checked={showEquipment}
              onChange={(e) => setShowEquipment(e.target.checked)}
              className="accent-emerald-500 rounded cursor-pointer"
            />
            <span className="font-mono text-[11px] font-semibold">Equipamiento (Extintores / Luces)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer select-none hover:text-white transition-colors">
            <input
              type="checkbox"
              checked={showBottleneckAlert}
              onChange={(e) => setShowBottleneckAlert(e.target.checked)}
              className="accent-red-500 rounded cursor-pointer"
            />
            <span className="font-mono text-[11px] font-semibold text-rose-300">Zona de No Detención</span>
          </label>
        </div>

        <div className="text-[11px] font-mono text-slate-500 hidden sm:block">
          Punto de reunión final: Playón de Educación Física (afueras del colegio)
        </div>
      </div>

      {/* ÁREA PRINCIPAL: SVG INTERACTIVO + PANEL DETALLE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 relative">
        {/* CANVAS SVG DE PLANO */}
        <div className="lg:col-span-8 p-4 sm:p-8 flex items-center justify-center bg-[#050914] relative overflow-hidden">
          {/* Fondo de Cuadrícula Cyan Estilo Blueprint CAD */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(to right, #0284c7 1px, transparent 1px),
                                linear-gradient(to bottom, #0284c7 1px, transparent 1px)`,
              backgroundSize: '24px 24px',
            }}
          />

          <svg
            viewBox="0 0 940 730"
            className="w-full h-auto max-h-[660px] drop-shadow-2xl select-none z-10"
            style={{ filter: 'drop-shadow(0 0 16px rgba(14, 165, 233, 0.08))' }}
          >
            <defs>
              <pattern id="bottleneckHatch" width="12" height="12" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="12" stroke="#ef4444" strokeWidth="4" opacity="0.3" />
              </pattern>
              <pattern id="rampStripes" width="16" height="16" patternTransform="rotate(15 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="16" stroke="#10b981" strokeWidth="1" opacity="0.25" />
              </pattern>
              <pattern id="rampTurnStripes" width="16" height="16" patternTransform="rotate(75 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="16" stroke="#10b981" strokeWidth="1" opacity="0.25" />
              </pattern>
              <marker id="arrowGreen" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#10b981" />
              </marker>
              <marker id="arrowAmber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#f59e0b" />
              </marker>
              <marker id="arrowSky" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#38bdf8" />
              </marker>
            </defs>

            {/* MARCO EXTERIOR DEL PLANO TÉCNICO */}
            <rect
              x="20"
              y="20"
              width="900"
              height="690"
              fill="none"
              stroke="#0369a1"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.4"
            />

            {/* ETIQUETA INDICADORA DE NIVEL: SUBSUELO */}
            <g transform="translate(40, 32)">
              <rect x="0" y="0" width="220" height="22" rx="4" fill="rgba(14, 165, 233, 0.15)" stroke="#0ea5e9" strokeWidth="1" />
              <text x="110" y="15" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontWeight="900" fontFamily="monospace">
                ▼ SECTOR NIVEL SUBSUELO ▼
              </text>
            </g>

            {/* ======================================================== */}
            {/* BLOQUE SUPERIOR IZQUIERDA: AULA DE COMUNICACIONES (SUBSUELO) */}
            {/* FRENTE A AULA 5TO C */}
            {/* ======================================================== */}
            <g
              onClick={() => setSelectedRoom(ROOM_DATA.aula11)}
              className="cursor-pointer transition-all duration-300"
            >
              <rect
                x="80"
                y="55"
                width="250"
                height="125"
                rx="4"
                fill={selectedRoom.id === 'aula11' ? 'rgba(16, 185, 129, 0.16)' : 'rgba(15, 23, 42, 0.75)'}
                stroke={isHighlighted('1') ? (selectedRoom.id === 'aula11' ? '#34d399' : '#10b981') : '#334155'}
                strokeWidth={selectedRoom.id === 'aula11' ? '3' : '2'}
                className="transition-colors duration-300"
              />
              {/* Puerta al pasillo central */}
              <line x1="330" y1="135" x2="330" y2="170" stroke="#050914" strokeWidth="6" />
              <path d="M 330 135 A 35 35 0 0 1 365 170" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Insignia de Paso 1 */}
              <circle cx="112" cy="88" r="16" fill="#10b981" />
              <text x="112" y="93" textAnchor="middle" fill="#020617" fontSize="13" fontWeight="900" fontFamily="monospace">
                1
              </text>

              {/* Texto de Aula de Comunicaciones */}
              <text x="140" y="82" fill="#f8fafc" fontSize="14" fontWeight="bold">
                AULA COMUNICACIONES
              </text>
              <text x="140" y="99" fill="#34d399" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                SUBSUELO • FRENTE A 5TO C
              </text>
              <text x="112" y="140" fill="#94a3b8" fontSize="10.5">
                Evacuada por: Joaquin Ferreyra y Maximo Ceballos
              </text>
              <text x="112" y="158" fill="#38bdf8" fontSize="10" fontStyle="italic">
                Salida inicial directa por el Pasillo Central
              </text>
            </g>

            {/* ======================================================== */}
            {/* BLOQUE SUPERIOR DERECHA: AULA 5TO C (SUBSUELO) */}
            {/* FRENTE AL AULA DE COMUNICACIONES */}
            {/* ======================================================== */}
            <g
              onClick={() => setSelectedRoom(ROOM_DATA.aula5toC)}
              className="cursor-pointer transition-all duration-300"
            >
              <rect
                x="390"
                y="55"
                width="265"
                height="125"
                rx="4"
                fill={selectedRoom.id === 'aula5toC' ? 'rgba(245, 158, 11, 0.16)' : 'rgba(15, 23, 42, 0.75)'}
                stroke={isHighlighted('2') ? (selectedRoom.id === 'aula5toC' ? '#fbbf24' : '#f59e0b') : '#334155'}
                strokeWidth={selectedRoom.id === 'aula5toC' ? '3' : '2'}
                className="transition-colors duration-300"
              />
              {/* Puerta hacia pasillo central */}
              <line x1="390" y1="135" x2="390" y2="170" stroke="#050914" strokeWidth="6" />
              <path d="M 390 135 A 35 35 0 0 0 355 170" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Insignia de Paso 2 */}
              <circle cx="422" cy="88" r="16" fill="#f59e0b" />
              <text x="422" y="93" textAnchor="middle" fill="#020617" fontSize="13" fontWeight="900" fontFamily="monospace">
                2
              </text>

              {/* Texto Aula 5to C */}
              <text x="450" y="82" fill="#f8fafc" fontSize="14" fontWeight="bold">
                AULA 5TO C
              </text>
              <text x="450" y="99" fill="#fbbf24" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                SUBSUELO • FRENTE A COMUNICACIONES
              </text>
              <text x="422" y="140" fill="#94a3b8" fontSize="10.5">
                Evacuada por: Federico Sanchez y Alan Andrada
              </text>
              <text x="422" y="158" fill="#fcd34d" fontSize="10" fontStyle="italic">
                Salida coordinada tras el paso de Comunicaciones
              </text>
            </g>

            {/* ======================================================== */}
            {/* BLOQUE DERECHA INFERIOR: LABORATORIO (SUBSUELO) */}
            {/* SIN OCUPANTES PORQUE LOS DE 7MO HACÍAN EL SIMULACRO */}
            {/* ======================================================== */}
            <g
              onClick={() => setSelectedRoom(ROOM_DATA.laboratorio)}
              className="cursor-pointer transition-all duration-300"
            >
              <rect
                x="390"
                y="215"
                width="265"
                height="150"
                rx="4"
                fill={selectedRoom.id === 'laboratorio' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(15, 23, 42, 0.85)'}
                stroke={isHighlighted('2') ? (selectedRoom.id === 'laboratorio' ? '#fbbf24' : '#f59e0b') : '#334155'}
                strokeWidth={selectedRoom.id === 'laboratorio' ? '3' : '2'}
                className="transition-colors duration-300"
              />
              {/* Puerta hacia el pasillo central */}
              <line x1="390" y1="285" x2="390" y2="330" stroke="#050914" strokeWidth="6" />
              <path d="M 390 285 A 30 30 0 0 0 360 315" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />

              <circle cx="422" cy="250" r="14" fill="#f59e0b" />
              <text x="422" y="255" textAnchor="middle" fill="#020617" fontSize="12" fontWeight="900" fontFamily="monospace">
                2
              </text>

              <text x="445" y="248" fill="#f8fafc" fontSize="14" fontWeight="bold">
                LABORATORIO
              </text>
              <text x="445" y="265" fill="#fbbf24" fontSize="10" fontWeight="bold" fontFamily="monospace">
                SUBSUELO • SIN ALUMNOS DENTRO
              </text>
              <text x="415" y="298" fill="#fcd34d" fontSize="10.5" fontWeight="semibold">
                No había nadie: los de 7mo hacían el simulacro
              </text>
              <text x="415" y="318" fill="#94a3b8" fontSize="10">
                Alumnos de 7mo coordinando la evacuación
              </text>
              <text x="415" y="338" fill="#38bdf8" fontSize="10" fontStyle="italic">
                Mia Rodriguez evacuó a las de Limpieza
              </text>
            </g>

            {/* ======================================================== */}
            {/* PASILLO CENTRAL (SUBSUELO) - CONTROLADO POR IGNACIO GONZALES */}
            {/* ======================================================== */}
            <line x1="330" y1="55" x2="330" y2="520" stroke="#0284c7" strokeWidth="2.5" />
            <line x1="390" y1="55" x2="390" y2="380" stroke="#0284c7" strokeWidth="2.5" />

            <rect
              x="332"
              y="55"
              width="56"
              height="440"
              fill="rgba(14, 165, 233, 0.05)"
              className="pointer-events-none"
            />
            <text
              x="361"
              y="265"
              textAnchor="middle"
              transform="rotate(90 361 265)"
              fill="#38bdf8"
              fontSize="11"
              fontWeight="bold"
              letterSpacing="2.5"
              fontFamily="monospace"
              opacity="0.85"
            >
              PASILLO CENTRAL SUBSUELO (CONTROL: IGNACIO GONZALES)
            </text>

            {/* ======================================================== */}
            {/* BLOQUE INFERIOR IZQUIERDA: DIRECCIÓN Y SECRETARÍA */}
            {/* UBICADA ARRIBA (PLANTA ALTA / NIVEL SUPERIOR) */}
            {/* ======================================================== */}
            <g
              onClick={() => setSelectedRoom(ROOM_DATA.direccion)}
              className="cursor-pointer transition-all duration-300"
            >
              <rect
                x="110"
                y="485"
                width="175"
                height="150"
                rx="4"
                fill={selectedRoom.id === 'direccion' ? 'rgba(56, 189, 248, 0.2)' : 'rgba(15, 23, 42, 0.85)'}
                stroke={isHighlighted('3') ? (selectedRoom.id === 'direccion' ? '#7dd3fc' : '#38bdf8') : '#334155'}
                strokeWidth={selectedRoom.id === 'direccion' ? '3' : '2'}
                className="transition-colors duration-300"
              />
              <line x1="285" y1="535" x2="285" y2="575" stroke="#050914" strokeWidth="6" />
              <path d="M 285 535 A 40 40 0 0 1 325 575" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Insignia de Paso 3 */}
              <circle cx="140" cy="515" r="16" fill="#38bdf8" />
              <text x="140" y="520" textAnchor="middle" fill="#020617" fontSize="13" fontWeight="900" fontFamily="monospace">
                3
              </text>

              <text x="165" y="513" fill="#f8fafc" fontSize="13.5" fontWeight="bold">
                DIRECCIÓN Y
              </text>
              <text x="165" y="529" fill="#f8fafc" fontSize="13.5" fontWeight="bold">
                SECRETARÍA
              </text>
              <text x="125" y="558" fill="#38bdf8" fontSize="10.5" fontWeight="900" fontFamily="monospace">
                UBICADA ARRIBA (PLANTA ALTA)
              </text>
              <text x="125" y="580" fill="#e2e8f0" fontSize="10" fontWeight="semibold">
                Ignacio Gonzales controló que no
              </text>
              <text x="125" y="596" fill="#e2e8f0" fontSize="10" fontWeight="semibold">
                quede nadie en el pasillo antes de evacuar
              </text>
              <text x="125" y="618" fill="#94a3b8" fontSize="9.5" fontStyle="italic">
                Cierre de puertas y corte de suministros
              </text>
            </g>

            {/* ======================================================== */}
            {/* ZONA CRÍTICA: DESEMBOQUE FRENTE A SECRETARÍA (NO DETENERSE) */}
            {/* ======================================================== */}
            {showBottleneckAlert && (
              <g
                onClick={() => setSelectedRoom(ROOM_DATA.cuelloBotella)}
                className="cursor-pointer"
              >
                <rect
                  x="295"
                  y="500"
                  width="85"
                  height="75"
                  fill="url(#bottleneckHatch)"
                  stroke="#ef4444"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <rect
                  x="290"
                  y="492"
                  width="95"
                  height="16"
                  rx="3"
                  fill="#ef4444"
                />
                <text x="337" y="504" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="900" fontFamily="monospace">
                  ¡NO DETENERSE!
                </text>
              </g>
            )}

            {/* ======================================================== */}
            {/* RAMPA INFERIOR: SUBE DESDE SUBSUELO, DOBLA Y SIGUE SUBIENDO */}
            {/* ======================================================== */}
            <g
              onClick={() => setSelectedRoom(ROOM_DATA.rampa)}
              className="cursor-pointer transition-all duration-300"
            >
              {/* Tramo 1 de la rampa inclinada: sube hacia la derecha */}
              <polygon
                points="380,520 670,490 670,545 365,580"
                fill="url(#rampStripes)"
                stroke="#10b981"
                strokeWidth={selectedRoom.id === 'rampa' ? '3' : '2'}
              />
              {/* Línea divisoria central del carril de subida */}
              <line
                x1="375"
                y1="550"
                x2="650"
                y2="518"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="6 4"
              />

              {/* Indicador de sentido: MANTENER LA DERECHA */}
              <rect x="420" y="555" width="200" height="22" rx="4" fill="rgba(16, 185, 129, 0.9)" />
              <text x="520" y="570" textAnchor="middle" fill="#020617" fontSize="10.5" fontWeight="900" fontFamily="monospace">
                MANTENER LA DERECHA &gt;&gt;&gt;
              </text>

              {/* TRAMO 2: LA RAMPA DOBLA Y SIGUE SUBIENDO HACIA ARRIBA / EXTERIOR */}
              <path
                d="M 670 490 L 730 490 C 755 490 755 420 730 420 L 670 420 L 670 470 C 670 470 690 470 690 455 C 690 445 680 445 670 445 Z"
                fill="url(#rampTurnStripes)"
                stroke="#10b981"
                strokeWidth="2"
              />

              {/* Tramo superior de la rampa que continúa subiendo */}
              <polygon
                points="670,420 860,395 860,445 670,470"
                fill="url(#rampStripes)"
                stroke="#10b981"
                strokeWidth="2"
              />

              {/* Cartel explicativo de la rampa doblando */}
              <rect
                x="675"
                y="485"
                width="220"
                height="65"
                rx="6"
                fill="rgba(15, 23, 42, 0.95)"
                stroke="#10b981"
                strokeWidth="1.5"
              />
              <text x="685" y="505" fill="#34d399" fontSize="11" fontWeight="900" fontFamily="monospace">
                ▲ LA RAMPA DOBLA AQUÍ
              </text>
              <text x="685" y="523" fill="#f8fafc" fontSize="11" fontWeight="bold">
                Y CONTINÚA SUBIENDO
              </text>
              <text x="685" y="540" fill="#94a3b8" fontSize="10">
                Hacia salida al nivel exterior
              </text>

              {/* Indicador de destino final: PLAYÓN DE EDUCACIÓN FÍSICA */}
              <g transform="translate(685, 335)">
                <rect
                  x="0"
                  y="0"
                  width="210"
                  height="50"
                  rx="6"
                  fill="rgba(16, 185, 129, 0.15)"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                <circle cx="20" cy="25" r="11" fill="#10b981" />
                <text x="20" y="29" textAnchor="middle" fill="#020617" fontSize="10" fontWeight="900">
                  PR
                </text>
                <text x="38" y="21" fill="#ffffff" fontSize="11" fontWeight="bold">
                  PLAYÓN EDUCACIÓN FÍSICA
                </text>
                <text x="38" y="37" fill="#34d399" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                  PUNTO DE REUNIÓN (AFUERAS)
                </text>
              </g>
            </g>

            {/* ======================================================== */}
            {/* FLECHAS DE FLUJO DINÁMICO DE EVACUACIÓN */}
            {/* ======================================================== */}
            {showFlow && (
              <g className="pointer-events-none">
                {/* Flujo Paso 1: Salida de Aula Comunicaciones por pasillo */}
                {(activeStep === 'all' || activeStep === '1') && (
                  <path
                    d="M 270 155 L 360 155 L 360 520"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3.5"
                    strokeDasharray="8 6"
                    markerEnd="url(#arrowGreen)"
                    className="animate-pulse"
                  />
                )}

                {/* Flujo Paso 2: Salida de 5to C y Laboratorio */}
                {(activeStep === 'all' || activeStep === '2') && (
                  <g>
                    <path
                      d="M 430 155 L 360 155 L 360 530"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="3"
                      strokeDasharray="8 6"
                      markerEnd="url(#arrowAmber)"
                    />
                    <path
                      d="M 430 295 L 360 295 L 360 535"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="3"
                      strokeDasharray="8 6"
                      markerEnd="url(#arrowAmber)"
                    />
                  </g>
                )}

                {/* Flujo en Rampa: subida, curva y continuación hacia el playón */}
                <path
                  d="M 360 540 Q 370 565 420 562 L 670 525 Q 730 520 730 455 Q 730 430 680 430 L 670 435 L 820 415"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="4"
                  strokeDasharray="10 6"
                  markerEnd="url(#arrowGreen)"
                  className="animate-pulse"
                />

                {/* Flujo Paso 3: Dirección y Secretaría (tras confirmación de pasillo) */}
                {(activeStep === 'all' || activeStep === '3') && (
                  <path
                    d="M 275 555 L 350 555 Q 370 565 420 562"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                    markerEnd="url(#arrowSky)"
                  />
                )}
              </g>
            )}

            {/* ======================================================== */}
            {/* EQUIPAMIENTO DE EMERGENCIA (EXTINTORES, LUCES, BOTIQUÍN) */}
            {/* ======================================================== */}
            {showEquipment && (
              <g className="pointer-events-none">
                <g transform="translate(310, 110)">
                  <circle cx="8" cy="8" r="9" fill="#ef4444" />
                  <text x="8" y="11" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
                    E
                  </text>
                </g>
                <g transform="translate(400, 240)">
                  <circle cx="8" cy="8" r="9" fill="#ef4444" />
                  <text x="8" y="11" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
                    E
                  </text>
                </g>
                <g transform="translate(290, 520)">
                  <circle cx="8" cy="8" r="9" fill="#ef4444" />
                  <text x="8" y="11" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
                    E
                  </text>
                </g>

                <g transform="translate(352, 90)">
                  <rect x="0" y="0" width="16" height="8" rx="2" fill="#eab308" />
                  <line x1="8" y1="8" x2="8" y2="15" stroke="#eab308" strokeWidth="1.5" strokeDasharray="2 1" />
                </g>
                <g transform="translate(352, 240)">
                  <rect x="0" y="0" width="16" height="8" rx="2" fill="#eab308" />
                  <line x1="8" y1="8" x2="8" y2="15" stroke="#eab308" strokeWidth="1.5" strokeDasharray="2 1" />
                </g>
                <g transform="translate(480, 525)">
                  <rect x="0" y="0" width="16" height="8" rx="2" fill="#eab308" />
                  <line x1="8" y1="8" x2="8" y2="15" stroke="#eab308" strokeWidth="1.5" strokeDasharray="2 1" />
                </g>

                <g transform="translate(125, 600)">
                  <rect x="0" y="0" width="16" height="16" rx="3" fill="#10b981" />
                  <path d="M 8 3 L 8 13 M 3 8 L 13 8" stroke="#ffffff" strokeWidth="2.5" />
                </g>
              </g>
            )}

            {/* LEYENDA TÉCNICA RÁPIDA EN ESQUINA DEL SVG */}
            <g transform="translate(40, 650)" className="pointer-events-none">
              <rect x="0" y="0" width="580" height="45" rx="6" fill="rgba(10, 17, 34, 0.9)" stroke="#1e293b" />
              <circle cx="20" cy="22" r="5" fill="#ef4444" />
              <text x="32" y="26" fill="#cbd5e1" fontSize="10">
                Extintor ABC
              </text>

              <rect x="110" y="18" width="12" height="8" rx="2" fill="#eab308" />
              <text x="128" y="26" fill="#cbd5e1" fontSize="10">
                Luz Emergencia
              </text>

              <line x1="230" y1="22" x2="255" y2="22" stroke="#10b981" strokeWidth="3" strokeDasharray="4 2" />
              <text x="265" y="26" fill="#cbd5e1" fontSize="10">
                Ruta de Escape (Rampa Sube y Dobla)
              </text>

              <rect x="445" y="16" width="12" height="12" fill="url(#bottleneckHatch)" stroke="#ef4444" strokeWidth="1" />
              <text x="465" y="26" fill="#f87171" fontSize="10" fontWeight="bold">
                Zona No Detención
              </text>
            </g>
          </svg>
        </div>

        {/* PANEL LATERAL DE DETALLES TÉCNICOS DEL SECTOR SELECCIONADO */}
        <div className="lg:col-span-4 p-5 sm:p-7 bg-[#0b1329] border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded bg-slate-800 text-slate-300">
                {selectedRoom.type}
              </span>
              {selectedRoom.stepNumber && (
                <span className="text-[11px] font-mono font-black text-slate-950 px-2.5 py-0.5 rounded-full bg-emerald-400">
                  FASE {selectedRoom.stepNumber}
                </span>
              )}
            </div>

            <h4 className="text-2xl font-black text-white tracking-tight mb-2">
              {selectedRoom.name}
            </h4>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
              {selectedRoom.description}
            </p>

            {/* CUADRO DE ALERTA CRÍTICA */}
            {selectedRoom.criticalNotice && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 mb-6 flex gap-3">
                <Icon icon="mdi:alert-decagram-outline" className="text-2xl flex-shrink-0 text-amber-400 mt-0.5" />
                <div>
                  <div className="text-[11px] font-bold font-mono uppercase tracking-wider text-amber-300 mb-0.5">
                    Consigna Operativa de Evacuación
                  </div>
                  <div className="text-xs leading-snug">
                    {selectedRoom.criticalNotice}
                  </div>
                </div>
              </div>
            )}

            {/* PARÁMETROS OPERATIVOS EXACTOS (SIN AFORO Y SIN TIEMPO SEGÚN SOLICITUD) */}
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Icon icon="mdi:floor-plan" className="text-slate-300 text-sm" />
                  Ubicación Edilicia:
                </span>
                <span className="font-bold text-white text-right">
                  {selectedRoom.level}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex flex-col gap-1">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Icon icon="mdi:account-badge-outline" className="text-slate-300 text-sm" />
                  Responsable Asignado:
                </span>
                <span className="font-bold text-emerald-400">
                  {selectedRoom.responsible}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex flex-col gap-1">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Icon icon="mdi:routes" className="text-slate-300 text-sm" />
                  Vía de Escape Primaria:
                </span>
                <span className="text-slate-200 text-[11px] leading-relaxed">
                  {selectedRoom.route}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex flex-col gap-1">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Icon icon="mdi:flag-checkered" className="text-slate-300 text-sm" />
                  Punto de Reunión Final:
                </span>
                <span className="text-emerald-300 font-bold text-[11px] leading-relaxed">
                  {selectedRoom.destination}
                </span>
              </div>
            </div>
          </div>

          {/* ACCESOS DIRECTOS A OTROS ESPACIOS */}
          <div className="pt-6 mt-6 border-t border-slate-800">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2.5">
              Acceso Rápido a Sectores del Plano:
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setSelectedRoom(ROOM_DATA.aula11)}
                className={`px-2.5 py-1.5 rounded-lg text-left text-[11px] font-bold border transition-all ${
                  selectedRoom.id === 'aula11'
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                1. Aula Comunicaciones
              </button>
              <button
                onClick={() => setSelectedRoom(ROOM_DATA.aula5toC)}
                className={`px-2.5 py-1.5 rounded-lg text-left text-[11px] font-bold border transition-all ${
                  selectedRoom.id === 'aula5toC'
                    ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                2. Aula 5to C (Subsuelo)
              </button>
              <button
                onClick={() => setSelectedRoom(ROOM_DATA.laboratorio)}
                className={`px-2.5 py-1.5 rounded-lg text-left text-[11px] font-bold border transition-all ${
                  selectedRoom.id === 'laboratorio'
                    ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                2. Laboratorio (7mo)
              </button>
              <button
                onClick={() => setSelectedRoom(ROOM_DATA.direccion)}
                className={`px-2.5 py-1.5 rounded-lg text-left text-[11px] font-bold border transition-all ${
                  selectedRoom.id === 'direccion'
                    ? 'bg-sky-500/20 border-sky-500 text-sky-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                3. Dirección y Secretaría
              </button>
              <button
                onClick={() => setSelectedRoom(ROOM_DATA.rampa)}
                className={`px-2.5 py-1.5 rounded-lg text-left text-[11px] font-bold border transition-all ${
                  selectedRoom.id === 'rampa'
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                Rampa (Sube y Dobla)
              </button>
              <button
                onClick={() => setSelectedRoom(ROOM_DATA.cuelloBotella)}
                className={`px-2.5 py-1.5 rounded-lg text-left text-[11px] font-bold border transition-all ${
                  selectedRoom.id === 'cuelloBotella'
                    ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                Zona No Detención
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
