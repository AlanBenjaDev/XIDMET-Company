'use client'

import React, { useState } from 'react'
import { Icon } from '@iconify/react'

type StepType = 'all' | '1' | '2' | '3'

interface RoomInfo {
  id: string
  name: string
  step: '1' | '2' | '3' | 'support'
  stepNumber?: number
  capacity: string
  timeEst: string
  responsible: string
  route: string
  criticalNotice?: string
  description: string
  type: string
}

const ROOM_DATA: Record<string, RoomInfo> = {
  aula11: {
    id: 'aula11',
    name: 'Aula de Comunicaciones (11)',
    step: '1',
    stepNumber: 1,
    capacity: '25 a 30 alumnos + 1 docente',
    timeEst: '45 a 60 segundos',
    responsible: 'Docente a cargo de Comunicaciones',
    route: 'Salida directa por puerta lateral al Pasillo Central, avance continuo hacia el sur rumbo a la rampa exterior.',
    criticalNotice: 'Despeje inicial prioritario: es el sector más profundo del subsuelo. No aguardar a otros cursos.',
    description: 'Espacio académico del subsuelo. Inicia la secuencia de evacuación para evitar que el pasillo colapse antes de la salida de cursos contiguos.',
    type: 'Sector Académico Subsuelo'
  },
  aula12: {
    id: 'aula12',
    name: 'Aula de 5° B (12)',
    step: '2',
    stepNumber: 2,
    capacity: '28 a 32 alumnos + 1 docente',
    timeEst: '50 a 70 segundos',
    responsible: 'Docente a cargo de 5° B',
    route: 'Incorporación inmediata al Pasillo Central tras el paso del Aula 11. Descenso coordinado por eje central hacia la rampa.',
    criticalNotice: 'Aguardar el paso del contingente del Aula 11 e integrarse manteniendo fila india por el margen derecho.',
    description: 'Aula ubicada en el ala derecha superior del subsuelo. Forma parte de la Fase 2 escalonada de evacuación.',
    type: 'Sector Académico Subsuelo'
  },
  subsueloExtra: {
    id: 'subsueloExtra',
    name: 'Aula Subsuelo / Taller',
    step: '2',
    stepNumber: 2,
    capacity: '20 alumnos + 1 instructor',
    timeEst: '50 a 65 segundos',
    responsible: 'Instructor técnico de turno',
    route: 'Desalojo por puerta oeste hacia el Pasillo Central, confluyendo en forma ordenada con 5° B hacia la rampa.',
    criticalNotice: 'Cortar inmediatamente la llave seccional de energía de máquinas antes de salir.',
    description: 'Espacio técnico de subsuelo adyacente a 5° B con equipos de laboratorio.',
    type: 'Taller & Prácticas Técnicas'
  },
  paicor: {
    id: 'paicor',
    name: 'Sector PAICOR (Cocina y Comedor)',
    step: '2',
    stepNumber: 2,
    capacity: '40 a 60 alumnos + personal de cocina',
    timeEst: '60 a 90 segundos',
    responsible: 'Personal de cocina y celadores PAICOR',
    route: 'Evacuación por doble puerta de acceso hacia el Pasillo Central, continuando directamente hacia el desemboque de la rampa.',
    criticalNotice: 'El personal de cocina debe accionar la parada de emergencia de gas antes de abandonar las instalaciones.',
    description: 'Comedor escolar y cocina donde comen los alumnos. Posee alto tránsito en horarios de almuerzo y merienda.',
    type: 'Sector de Alimentación & Concurrencia'
  },
  direccion: {
    id: 'direccion',
    name: 'Dirección y Secretaría',
    step: '3',
    stepNumber: 3,
    capacity: '6 a 10 personas (Directivos, Secretarios y visitantes)',
    timeEst: '90 a 120 segundos (cierre final)',
    responsible: 'Director / Vicedirector / Secretario',
    route: 'Salida directa desde el módulo administrativo hacia el patio exterior por la rampa una vez verificadas las aulas.',
    criticalNotice: 'Verificación final de despeje total de subsuelo, retiro de registro de asistencia y corte de suministros generales.',
    description: 'Bloque administrativo independiente ubicado estratégicamente frente a la desembocadura de la rampa exterior.',
    type: 'Administración & Control de Emergencias'
  },
  rampa: {
    id: 'rampa',
    name: 'Rampa Curva de Evacuación Exterior',
    step: 'support',
    capacity: 'Flujo de evacuación unidireccional de alto caudal',
    timeEst: 'Tránsito fluido continuo',
    responsible: 'Líderes de Brigada / Docentes Guía',
    route: 'Ascenso directo hacia el Patio Exterior de Seguridad.',
    criticalNotice: 'OBLIGATORIO: Mantener la derecha para dejar libre la mano izquierda a brigadistas y rescatistas.',
    description: 'Vía principal de desocupación y desnivel que comunica el nivel de subsuelo y planta baja con el exterior seguro.',
    type: 'Vía Primaria de Escape'
  },
  cuelloBotella: {
    id: 'cuelloBotella',
    name: 'Desemboque Frente a Secretaría (Zona Crítica)',
    step: 'support',
    capacity: 'Zona de paso libre y tránsito continuo',
    timeEst: '0 segundos de detención permitidos',
    responsible: 'Coordinador de pasillo',
    route: 'Paso obligatorio directo hacia la rampa.',
    criticalNotice: 'ZONA DE NO DETENCIÓN: Prohibido detenerse o congregarse en este punto. Continuar la marcha hacia el exterior.',
    description: 'Intersección crítica donde el pasillo central desemboca frente a secretaría y conecta con la rampa de subida.',
    type: 'Punto Neurálgico de Seguridad'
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
              Esquema Técnico Vectorial CAD • Escala 1:100
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Plano Táctico de Evacuación Escalonada
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Interacción en tiempo real: seleccioná cada fase para visualizar el recorrido y las normas críticas.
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
            Paso 1: Aula 11
          </button>
          <button
            onClick={() => {
              setActiveStep('2')
              setSelectedRoom(ROOM_DATA.aula12)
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
            Paso 2: 5° B y PAICOR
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
            Paso 3: Administración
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
          Click en cada sector para desplegar especificaciones operativas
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
            viewBox="0 0 920 720"
            className="w-full h-auto max-h-[640px] drop-shadow-2xl select-none z-10"
            style={{ filter: 'drop-shadow(0 0 16px rgba(14, 165, 233, 0.08))' }}
          >
            <defs>
              {/* Patrón rayado de advertencia para zona de no detención */}
              <pattern id="bottleneckHatch" width="12" height="12" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="12" stroke="#ef4444" strokeWidth="4" opacity="0.3" />
              </pattern>
              {/* Patrón de rampa */}
              <pattern id="rampStripes" width="16" height="16" patternTransform="rotate(15 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="16" stroke="#10b981" strokeWidth="1" opacity="0.25" />
              </pattern>
              {/* Marcador de flecha verde para flujo de evacuación */}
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
              width="880"
              height="680"
              fill="none"
              stroke="#0369a1"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.4"
            />

            {/* ======================================================== */}
            {/* BLOQUE SUPERIOR IZQUIERDA: AULA 11 (COMUNICACIONES) - PASO 1 */}
            {/* ======================================================== */}
            <g
              onClick={() => setSelectedRoom(ROOM_DATA.aula11)}
              className="cursor-pointer transition-all duration-300"
            >
              <rect
                x="80"
                y="50"
                width="250"
                height="130"
                rx="4"
                fill={selectedRoom.id === 'aula11' ? 'rgba(16, 185, 129, 0.16)' : 'rgba(15, 23, 42, 0.75)'}
                stroke={isHighlighted('1') ? (selectedRoom.id === 'aula11' ? '#34d399' : '#10b981') : '#334155'}
                strokeWidth={selectedRoom.id === 'aula11' ? '3' : '2'}
                className="transition-colors duration-300"
              />
              {/* Puerta al pasillo central */}
              <line x1="330" y1="140" x2="330" y2="175" stroke="#050914" strokeWidth="6" />
              <path d="M 330 140 A 35 35 0 0 1 365 175" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Insignia de Paso 1 */}
              <circle cx="115" cy="85" r="16" fill="#10b981" />
              <text x="115" y="90" textAnchor="middle" fill="#020617" fontSize="13" fontWeight="900" fontFamily="monospace">
                1
              </text>

              {/* Texto de Aula 11 */}
              <text x="145" y="80" fill="#f8fafc" fontSize="15" fontWeight="bold">
                AULA DE COMUNICACIONES
              </text>
              <text x="145" y="98" fill="#34d399" fontSize="12" fontWeight="bold" fontFamily="monospace">
                SECTOR 11 • PASO 1 (DESPEJE INICIAL)
              </text>
              <text x="115" y="145" fill="#94a3b8" fontSize="11">
                Capacidad: ~30 personas • Salida hacia pasillo central
              </text>
            </g>

            {/* ======================================================== */}
            {/* BLOQUE SUPERIOR DERECHA 1: AULA 12 (5° B) - PASO 2 */}
            {/* ======================================================== */}
            <g
              onClick={() => setSelectedRoom(ROOM_DATA.aula12)}
              className="cursor-pointer transition-all duration-300"
            >
              <rect
                x="390"
                y="50"
                width="260"
                height="130"
                rx="4"
                fill={selectedRoom.id === 'aula12' ? 'rgba(245, 158, 11, 0.16)' : 'rgba(15, 23, 42, 0.75)'}
                stroke={isHighlighted('2') ? (selectedRoom.id === 'aula12' ? '#fbbf24' : '#f59e0b') : '#334155'}
                strokeWidth={selectedRoom.id === 'aula12' ? '3' : '2'}
                className="transition-colors duration-300"
              />
              {/* Puerta hacia pasillo central */}
              <line x1="390" y1="135" x2="390" y2="170" stroke="#050914" strokeWidth="6" />
              <path d="M 390 135 A 35 35 0 0 0 355 170" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Insignia de Paso 2 */}
              <circle cx="425" cy="85" r="16" fill="#f59e0b" />
              <text x="425" y="90" textAnchor="middle" fill="#020617" fontSize="13" fontWeight="900" fontFamily="monospace">
                2
              </text>

              {/* Texto Aula 12 */}
              <text x="455" y="80" fill="#f8fafc" fontSize="15" fontWeight="bold">
                AULA 5° B
              </text>
              <text x="455" y="98" fill="#fbbf24" fontSize="12" fontWeight="bold" fontFamily="monospace">
                SECTOR 12 • PASO 2 (DESCENSO CENTRAL)
              </text>
              <text x="425" y="145" fill="#94a3b8" fontSize="11">
                Capacidad: ~32 alumnos • Descenso escalonado
              </text>
            </g>

            {/* ======================================================== */}
            {/* BLOQUE SUPERIOR DERECHA 2: AULA SUBSUELO / TALLER */}
            {/* ======================================================== */}
            <g
              onClick={() => setSelectedRoom(ROOM_DATA.subsueloExtra)}
              className="cursor-pointer transition-all duration-300"
            >
              <rect
                x="390"
                y="200"
                width="260"
                height="115"
                rx="4"
                fill={selectedRoom.id === 'subsueloExtra' ? 'rgba(245, 158, 11, 0.16)' : 'rgba(15, 23, 42, 0.75)'}
                stroke={isHighlighted('2') ? '#eab308' : '#334155'}
                strokeWidth={selectedRoom.id === 'subsueloExtra' ? '3' : '2'}
                className="transition-colors duration-300"
              />
              {/* Puerta hacia pasillo central */}
              <line x1="390" y1="270" x2="390" y2="305" stroke="#050914" strokeWidth="6" />

              <text x="420" y="240" fill="#f8fafc" fontSize="14" fontWeight="bold">
                AULA SUBSUELO / TALLER
              </text>
              <text x="420" y="258" fill="#eab308" fontSize="11" fontWeight="bold" fontFamily="monospace">
                SECTOR TÉCNICO • CORTE DE MÁQUINAS
              </text>
              <text x="420" y="290" fill="#94a3b8" fontSize="11">
                Capacidad: ~20 alumnos • Confluencia a pasillo
              </text>
            </g>

            {/* ======================================================== */}
            {/* EXTENSIÓN DEL PASILLO / SECTOR PAICOR (COCINA & COMEDOR) */}
            {/* ======================================================== */}
            <g
              onClick={() => setSelectedRoom(ROOM_DATA.paicor)}
              className="cursor-pointer transition-all duration-300"
            >
              <rect
                x="390"
                y="335"
                width="260"
                height="145"
                rx="4"
                fill={selectedRoom.id === 'paicor' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(15, 23, 42, 0.85)'}
                stroke={isHighlighted('2') ? (selectedRoom.id === 'paicor' ? '#fbbf24' : '#f59e0b') : '#334155'}
                strokeWidth={selectedRoom.id === 'paicor' ? '3' : '2'}
                className="transition-colors duration-300"
              />
              {/* Doble puerta hacia el pasillo central */}
              <line x1="390" y1="410" x2="390" y2="465" stroke="#050914" strokeWidth="6" />
              <path d="M 390 410 A 30 30 0 0 0 360 440" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Insignia y detalles de PAICOR */}
              <circle cx="425" cy="370" r="14" fill="#f59e0b" />
              <text x="425" y="375" textAnchor="middle" fill="#020617" fontSize="12" fontWeight="900" fontFamily="monospace">
                2
              </text>

              <text x="450" y="367" fill="#f8fafc" fontSize="15" fontWeight="bold">
                SECTOR PAICOR
              </text>
              <text x="450" y="384" fill="#fbbf24" fontSize="11" fontWeight="bold" fontFamily="monospace">
                COCINA Y COMEDOR DE ALUMNOS
              </text>
              <text x="420" y="420" fill="#94a3b8" fontSize="11">
                Capacidad: ~60 alumnos • Corte de gas de emergencia
              </text>
              <text x="420" y="445" fill="#cbd5e1" fontSize="10.5" fontStyle="italic">
                Alargue central: acceso inmediato a desembocadura
              </text>
            </g>

            {/* ======================================================== */}
            {/* PASILLO CENTRAL (EJE PRINCIPAL DE CIRCULACIÓN) */}
            {/* ======================================================== */}
            {/* Paredes del pasillo */}
            <line x1="330" y1="50" x2="330" y2="520" stroke="#0284c7" strokeWidth="2.5" />
            <line x1="390" y1="50" x2="390" y2="480" stroke="#0284c7" strokeWidth="2.5" />

            {/* Fondo del pasillo */}
            <rect
              x="332"
              y="50"
              width="56"
              height="450"
              fill="rgba(14, 165, 233, 0.05)"
              className="pointer-events-none"
            />
            {/* Etiqueta vertical del pasillo */}
            <text
              x="361"
              y="270"
              textAnchor="middle"
              transform="rotate(90 361 270)"
              fill="#38bdf8"
              fontSize="12"
              fontWeight="bold"
              letterSpacing="3"
              fontFamily="monospace"
              opacity="0.8"
            >
              PASILLO CENTRAL DE SUBSUELO (EJE EVACUACIÓN)
            </text>

            {/* ======================================================== */}
            {/* BLOQUE INFERIOR IZQUIERDA: DIRECCIÓN Y SECRETARÍA - PASO 3 */}
            {/* ======================================================== */}
            <g
              onClick={() => setSelectedRoom(ROOM_DATA.direccion)}
              className="cursor-pointer transition-all duration-300"
            >
              <rect
                x="120"
                y="480"
                width="160"
                height="150"
                rx="4"
                fill={selectedRoom.id === 'direccion' ? 'rgba(56, 189, 248, 0.2)' : 'rgba(15, 23, 42, 0.85)'}
                stroke={isHighlighted('3') ? (selectedRoom.id === 'direccion' ? '#7dd3fc' : '#38bdf8') : '#334155'}
                strokeWidth={selectedRoom.id === 'direccion' ? '3' : '2'}
                className="transition-colors duration-300"
              />
              {/* Puerta frente a la desembocadura y la rampa */}
              <line x1="280" y1="535" x2="280" y2="575" stroke="#050914" strokeWidth="6" />
              <path d="M 280 535 A 40 40 0 0 1 320 575" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Insignia de Paso 3 */}
              <circle cx="150" cy="510" r="16" fill="#38bdf8" />
              <text x="150" y="515" textAnchor="middle" fill="#020617" fontSize="13" fontWeight="900" fontFamily="monospace">
                3
              </text>

              <text x="175" y="508" fill="#f8fafc" fontSize="14" fontWeight="bold">
                DIRECCIÓN Y
              </text>
              <text x="175" y="524" fill="#f8fafc" fontSize="14" fontWeight="bold">
                SECRETARÍA
              </text>
              <text x="135" y="555" fill="#7dd3fc" fontSize="11" fontWeight="bold" fontFamily="monospace">
                PASO 3 • VERIFICACIÓN
              </text>
              <text x="135" y="575" fill="#94a3b8" fontSize="10.5">
                Cierre final de puertas
              </text>
              <text x="135" y="593" fill="#94a3b8" fontSize="10.5">
                Corte de suministros
              </text>
              <text x="135" y="611" fill="#cbd5e1" fontSize="10" fontStyle="italic">
                Planillas de asistencia
              </text>
            </g>

            {/* ======================================================== */}
            {/* ZONA CRÍTICA: DESEMBOQUE FRENTE A SECRETARÍA (CUELLO DE BOTELLA) */}
            {/* ======================================================== */}
            {showBottleneckAlert && (
              <g
                onClick={() => setSelectedRoom(ROOM_DATA.cuelloBotella)}
                className="cursor-pointer"
              >
                {/* Zona achurada de peligro / no detención */}
                <rect
                  x="300"
                  y="500"
                  width="90"
                  height="75"
                  fill="url(#bottleneckHatch)"
                  stroke="#ef4444"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <rect
                  x="295"
                  y="492"
                  width="100"
                  height="16"
                  rx="3"
                  fill="#ef4444"
                />
                <text x="345" y="504" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="900" fontFamily="monospace">
                  ¡NO DETENERSE!
                </text>
              </g>
            )}

            {/* ======================================================== */}
            {/* RAMPA DE EVACUACIÓN CURVA / INCLINADA INFERIOR */}
            {/* ======================================================== */}
            <g
              onClick={() => setSelectedRoom(ROOM_DATA.rampa)}
              className="cursor-pointer transition-all duration-300"
            >
              {/* Estructura de la rampa inclinada ascendente hacia el exterior */}
              {/* Coordenadas basadas fielmente en el plano CAD sketch del usuario */}
              <polygon
                points="390,520 660,490 660,545 370,580"
                fill="url(#rampStripes)"
                stroke="#10b981"
                strokeWidth={selectedRoom.id === 'rampa' ? '3' : '2'}
              />
              {/* Pasamanos / Divisor central de carril en la rampa */}
              <line
                x1="380"
                y1="550"
                x2="630"
                y2="518"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="6 4"
              />

              {/* Indicador de sentido: MANTENER LA DERECHA */}
              <rect x="420" y="555" width="210" height="22" rx="4" fill="rgba(16, 185, 129, 0.9)" />
              <text x="525" y="570" textAnchor="middle" fill="#020617" fontSize="10.5" fontWeight="900" fontFamily="monospace">
                MANTENER LA DERECHA &gt;&gt;&gt;
              </text>

              {/* Retorno o desembarco exterior */}
              <rect
                x="660"
                y="480"
                width="180"
                height="80"
                rx="6"
                fill="rgba(16, 185, 129, 0.15)"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              <circle cx="685" cy="520" r="14" fill="#10b981" />
              <text x="685" y="525" textAnchor="middle" fill="#020617" fontSize="12" fontWeight="900">
                P
              </text>
              <text x="710" y="515" fill="#f8fafc" fontSize="13" fontWeight="bold">
                PATIO EXTERIOR
              </text>
              <text x="710" y="533" fill="#34d399" fontSize="11" fontWeight="bold" fontFamily="monospace">
                PUNTO DE ENCUENTRO SEGURO
              </text>
            </g>

            {/* ======================================================== */}
            {/* FLECHAS DE FLUJO DINÁMICO DE EVACUACIÓN */}
            {/* ======================================================== */}
            {showFlow && (
              <g className="pointer-events-none">
                {/* Flujo Paso 1: Salida de Aula 11 hacia pasillo y descenso */}
                {(activeStep === 'all' || activeStep === '1') && (
                  <g>
                    <path
                      d="M 280 155 L 360 155 L 360 520"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="3.5"
                      strokeDasharray="8 6"
                      markerEnd="url(#arrowGreen)"
                      className="animate-pulse"
                    />
                  </g>
                )}

                {/* Flujo Paso 2: Salida de Aula 12 y PAICOR hacia pasillo */}
                {(activeStep === 'all' || activeStep === '2') && (
                  <g>
                    {/* Desde Aula 12 */}
                    <path
                      d="M 430 155 L 360 155 L 360 530"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="3"
                      strokeDasharray="8 6"
                      markerEnd="url(#arrowAmber)"
                    />
                    {/* Desde Aula Subsuelo */}
                    <path
                      d="M 430 285 L 360 285"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                      markerEnd="url(#arrowAmber)"
                    />
                    {/* Desde Sector PAICOR */}
                    <path
                      d="M 430 435 L 360 435 L 360 535"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="3.5"
                      strokeDasharray="8 6"
                      markerEnd="url(#arrowAmber)"
                    />
                  </g>
                )}

                {/* Flujo en Rampa: Giro desde el pasillo hacia la rampa y subida por carril derecho */}
                <path
                  d="M 360 540 Q 370 565 420 562 L 660 525 L 700 525"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="4"
                  strokeDasharray="10 6"
                  markerEnd="url(#arrowGreen)"
                  className="animate-pulse"
                />

                {/* Flujo Paso 3: Dirección y Secretaría */}
                {(activeStep === 'all' || activeStep === '3') && (
                  <path
                    d="M 270 555 L 350 555 Q 370 565 420 562"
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
                {/* Extintores de Incendio (ABC) */}
                <g transform="translate(310, 110)">
                  <circle cx="8" cy="8" r="9" fill="#ef4444" />
                  <text x="8" y="11" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
                    E
                  </text>
                </g>
                <g transform="translate(400, 230)">
                  <circle cx="8" cy="8" r="9" fill="#ef4444" />
                  <text x="8" y="11" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
                    E
                  </text>
                </g>
                <g transform="translate(310, 390)">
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

                {/* Luces de Emergencia Autónomas (LED) */}
                <g transform="translate(352, 90)">
                  <rect x="0" y="0" width="16" height="8" rx="2" fill="#eab308" />
                  <line x1="8" y1="8" x2="8" y2="15" stroke="#eab308" strokeWidth="1.5" strokeDasharray="2 1" />
                </g>
                <g transform="translate(352, 230)">
                  <rect x="0" y="0" width="16" height="8" rx="2" fill="#eab308" />
                  <line x1="8" y1="8" x2="8" y2="15" stroke="#eab308" strokeWidth="1.5" strokeDasharray="2 1" />
                </g>
                <g transform="translate(352, 370)">
                  <rect x="0" y="0" width="16" height="8" rx="2" fill="#eab308" />
                  <line x1="8" y1="8" x2="8" y2="15" stroke="#eab308" strokeWidth="1.5" strokeDasharray="2 1" />
                </g>
                <g transform="translate(480, 525)">
                  <rect x="0" y="0" width="16" height="8" rx="2" fill="#eab308" />
                  <line x1="8" y1="8" x2="8" y2="15" stroke="#eab308" strokeWidth="1.5" strokeDasharray="2 1" />
                </g>

                {/* Botiquín de Primeros Auxilios */}
                <g transform="translate(130, 600)">
                  <rect x="0" y="0" width="16" height="16" rx="3" fill="#10b981" />
                  <path d="M 8 3 L 8 13 M 3 8 L 13 8" stroke="#ffffff" strokeWidth="2.5" />
                </g>
              </g>
            )}

            {/* LEYENDA TÉCNICA RÁPIDA EN ESQUINA DEL SVG */}
            <g transform="translate(40, 640)" className="pointer-events-none">
              <rect x="0" y="0" width="560" height="50" rx="6" fill="rgba(10, 17, 34, 0.9)" stroke="#1e293b" />
              {/* Ítems de la leyenda */}
              <circle cx="20" cy="25" r="5" fill="#ef4444" />
              <text x="32" y="29" fill="#cbd5e1" fontSize="10.5">
                Extintor ABC
              </text>

              <rect x="110" y="21" width="12" height="8" rx="2" fill="#eab308" />
              <text x="128" y="29" fill="#cbd5e1" fontSize="10.5">
                Luz de Emergencia
              </text>

              <line x1="240" y1="25" x2="265" y2="25" stroke="#10b981" strokeWidth="3" strokeDasharray="4 2" />
              <text x="275" y="29" fill="#cbd5e1" fontSize="10.5">
                Ruta de Escape
              </text>

              <rect x="370" y="19" width="12" height="12" fill="url(#bottleneckHatch)" stroke="#ef4444" strokeWidth="1" />
              <text x="390" y="29" fill="#f87171" fontSize="10.5" fontWeight="bold">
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
                    Consigna Obligatoria
                  </div>
                  <div className="text-xs leading-snug">
                    {selectedRoom.criticalNotice}
                  </div>
                </div>
              </div>
            )}

            {/* TABLA DE PARÁMETROS OPERATIVOS */}
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Icon icon="mdi:account-group" className="text-slate-300 text-sm" />
                  Aforo Nominal:
                </span>
                <span className="font-bold text-white text-right">
                  {selectedRoom.capacity}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Icon icon="mdi:timer-sand" className="text-slate-300 text-sm" />
                  Tiempo Estimado:
                </span>
                <span className="font-bold text-emerald-400 text-right">
                  {selectedRoom.timeEst}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex flex-col gap-1">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Icon icon="mdi:shield-account" className="text-slate-300 text-sm" />
                  Responsable del Desalojo:
                </span>
                <span className="font-bold text-slate-200">
                  {selectedRoom.responsible}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex flex-col gap-1">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Icon icon="mdi:routes" className="text-slate-300 text-sm" />
                  Vía de Escape Directa:
                </span>
                <span className="text-slate-200 text-[11px] leading-relaxed">
                  {selectedRoom.route}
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
                1. Aula 11 (Comun.)
              </button>
              <button
                onClick={() => setSelectedRoom(ROOM_DATA.aula12)}
                className={`px-2.5 py-1.5 rounded-lg text-left text-[11px] font-bold border transition-all ${
                  selectedRoom.id === 'aula12'
                    ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                2. Aula 5° B (12)
              </button>
              <button
                onClick={() => setSelectedRoom(ROOM_DATA.paicor)}
                className={`px-2.5 py-1.5 rounded-lg text-left text-[11px] font-bold border transition-all ${
                  selectedRoom.id === 'paicor'
                    ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                2. Comedor PAICOR
              </button>
              <button
                onClick={() => setSelectedRoom(ROOM_DATA.direccion)}
                className={`px-2.5 py-1.5 rounded-lg text-left text-[11px] font-bold border transition-all ${
                  selectedRoom.id === 'direccion'
                    ? 'bg-sky-500/20 border-sky-500 text-sky-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                3. Dirección & Secr.
              </button>
              <button
                onClick={() => setSelectedRoom(ROOM_DATA.rampa)}
                className={`px-2.5 py-1.5 rounded-lg text-left text-[11px] font-bold border transition-all ${
                  selectedRoom.id === 'rampa'
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                Rampa Exterior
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
