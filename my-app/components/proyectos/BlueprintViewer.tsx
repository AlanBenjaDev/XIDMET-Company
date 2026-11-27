'use client'
import React, { useState } from 'react'
import { Icon } from '@iconify/react'
import { useLanguage } from '@/components/TranslateButton'

type AmbienteId = 'dorm1' | 'bano1' | 'bano2' | 'dorm2' | 'social' | 'galeria' | 'exterior'

interface AmbienteInfo {
  id: AmbienteId
  nombre: string
  circuito: string
  area: string
  descripcion: string
  iluminacion: string[]
  tomas: string[]
  seguridad: string[]
}

export default function BlueprintViewer() {
  const { idioma } = useLanguage()
  const isEn = idioma === 'en'

  const [showIlum, setShowIlum] = useState(true)
  const [showTomas, setShowTomas] = useState(true)
  const [showSeguridad, setShowSeguridad] = useState(true)
  const [selectedAmb, setSelectedAmb] = useState<AmbienteId>('social')

  const ambientes: Record<AmbienteId, AmbienteInfo> = {
    dorm1: {
      id: 'dorm1',
      nombre: isEn ? 'Bedroom 1 (3.40 x 3.00 m)' : 'Dormitorio 1 (3,40 x 3,00 m)',
      circuito: 'IUG • TUG2',
      area: '10.2 m²',
      descripcion: isEn
        ? 'Master bedroom (3.40 x 3.00 m) with 1 IUG ceiling LED luminaire 18W, 3 TUG wall outlets, and switch next to entrance door.'
        : 'Dormitorio principal (3,40 x 3,00 m) con 1 boca IUG en techo (plafón LED 18 W luz cálida), 3 tomacorrientes TUG en circuito TUG2 y llave simple junto a la puerta de acceso.',
      iluminacion: [
        isEn ? '1x Ceiling LED square luminaire 18W warm light (IUG)' : '1x Plafón LED cuadrado 18 W luz cálida Candela en techo a 2,40 m (IUG)',
        isEn ? '1x Single-pole switch next to entrance door' : '1x Llave simple armada Kalop Civil 10 A junto a puerta de acceso (a 1,10 m)',
      ],
      tomas: [
        isEn ? '3x TUG sockets (10A) on circuit TUG2' : '3x Bocas de tomacorriente TUG (10A) en circuito TUG2 (muros norte y oeste)',
      ],
      seguridad: [
        isEn ? '1x Magnetic opening sensor on window + PIR zone' : '1x Sensor magnético NC Integra en ventana + sensor de humo',
      ],
    },
    bano1: {
      id: 'bano1',
      nombre: isEn ? 'Bathroom 1 (2.00 x 1.70 m)' : 'Baño 1 (2,00 x 1,70 m)',
      circuito: 'IUG • TUG2',
      area: '3.4 m²',
      descripcion: isEn
        ? 'Full bathroom with 1 IUG ceiling fixture 18W outside shower volume, 1 TUG socket, and single switch.'
        : 'Baño 1 (2,00 x 1,70 m) con 1 boca IUG (plafón LED 18 W en techo a 2,40 m fuera del volumen de ducha) y 1 toma TUG en circuito TUG2.',
      iluminacion: [
        isEn ? '1x Moisture-rated ceiling LED luminaire 18W (IUG)' : '1x Plafón LED cuadrado 18 W en techo fuera de ducha (IUG)',
        isEn ? '1x Single-pole switch at entrance' : '1x Llave simple armada Kalop Civil junto a puerta',
      ],
      tomas: [
        isEn ? '1x TUG socket (10A) on circuit TUG2 protected by 30mA RCD' : '1x Boca de tomacorriente TUG (10A) protegida por diferencial 30 mA (TUG2)',
      ],
      seguridad: [
        isEn ? '30mA high-sensitivity differential protection' : 'Protección diferencial Easy9 de alta sensibilidad 30 mA y puesta a tierra equipotencial',
      ],
    },
    bano2: {
      id: 'bano2',
      nombre: isEn ? 'Bathroom 2 (2.00 x 1.70 m)' : 'Baño 2 (2,00 x 1,70 m)',
      circuito: 'IUG • TUG2',
      area: '3.4 m²',
      descripcion: isEn
        ? 'Second bathroom with 1 IUG ceiling fixture 18W outside shower volume, 1 TUG socket, and single switch.'
        : 'Baño 2 (2,00 x 1,70 m) con 1 boca IUG en techo (plafón LED 18 W fuera de ducha) y 1 toma TUG en circuito TUG2.',
      iluminacion: [
        isEn ? '1x Ceiling LED luminaire 18W (IUG)' : '1x Plafón LED cuadrado 18 W en techo a 2,40 m (IUG)',
        isEn ? '1x Single-pole switch at entrance' : '1x Llave simple armada Kalop Civil junto a puerta',
      ],
      tomas: [
        isEn ? '1x TUG socket (10A) on circuit TUG2' : '1x Boca de tomacorriente TUG (10A) en circuito TUG2',
      ],
      seguridad: [
        isEn ? '30mA life-protection differential coverage' : 'Protección diferencial 30 mA y jabalina de puesta a tierra R < 5 Ω',
      ],
    },
    dorm2: {
      id: 'dorm2',
      nombre: isEn ? 'Bedroom 2 (3.40 x 3.00 m)' : 'Dormitorio 2 (3,40 x 3,00 m)',
      circuito: 'IUG • TUG2',
      area: '10.2 m²',
      descripcion: isEn
        ? 'Secondary bedroom (3.40 x 3.00 m) with 1 IUG ceiling LED luminaire 18W, 3 TUG wall outlets, and switch next to entrance door.'
        : 'Dormitorio 2 (3,40 x 3,00 m) con 1 boca IUG en techo (plafón LED 18 W luz cálida), 3 tomas TUG en circuito TUG2 y llave simple junto a puerta.',
      iluminacion: [
        isEn ? '1x Ceiling LED square luminaire 18W warm light (IUG)' : '1x Plafón LED cuadrado 18 W luz cálida Candela en techo (IUG)',
        isEn ? '1x Single-pole switch next to door' : '1x Llave simple armada Kalop Civil junto a puerta',
      ],
      tomas: [
        isEn ? '3x TUG sockets (10A) on circuit TUG2' : '3x Bocas de tomacorriente TUG (10A) en circuito TUG2 (muros sur y oeste)',
      ],
      seguridad: [
        isEn ? '1x Optical smoke detector + magnetic window sensor' : '1x Detector óptico de humo + sensor magnético NC Integra en ventana',
      ],
    },
    social: {
      id: 'social',
      nombre: isEn ? 'Living - Dining - Kitchen (3.90 x 9.00 m)' : 'Estar - Comedor - Cocina (3,90 x 9,00 m)',
      circuito: 'IUG • TUG1 • TUE1 • TUE2',
      area: '35.1 m²',
      descripcion: isEn
        ? 'Integrated social area (3.90 x 9.00 m) with 3 IUG ceiling fixtures 18W, 7 TUG sockets + 2 fixed modules, 2-way combination lighting, and Main Distribution Panel.'
        : 'Gran ambiente integrado (3,90 x 9,00 m): Estar (1 IUG, 2 TUG, 2 llaves combinación), Comedor (1 IUG, 2 TUG, 1 llave simple), Cocina (1 IUG, 3 TUG + 2 módulos fijos). Aloja Tablero Principal y Tablero Seccional.',
      iluminacion: [
        isEn ? '3x Ceiling LED 18W fixtures: Living (warm), Dining (warm), Kitchen (neutral) (IUG)' : '3x Plafones LED 18 W: Estar (cálida, comb.), Comedor (cálida, simple), Cocina (neutra, simple) (IUG)',
        isEn ? 'Hall connection: 1x Ceiling LED 18W + 2 two-way combination switches (IUG)' : 'Hall de paso: 1x Plafón LED 18 W con 2 llaves combinación en extremos (IUG)',
      ],
      tomas: [
        isEn ? '7x TUG sockets + 2 fixed appliance modules on circuit TUG1 (2,200 VA)' : '7x Bocas de tomas TUG + 2 módulos para electrodomésticos fijos de mesada en circuito TUG1 (2.200 VA)',
        isEn ? '1x TUE socket for Cem Suri500 Alarm & Dahua XVR (circuit TUE1)' : '1x Toma TUE para central de alarma Cem Suri500 y XVR Dahua 4CH (circuito TUE1)',
      ],
      seguridad: [
        isEn ? 'Main Panel (DIN 4 mod) + Sub-Panel (12 mod) + Cem Suri500 Alarm + 4CH XVR' : 'Tablero Principal DIN 4 mod (Térmica 2x32A) + Tablero Seccional 12 mod (Diferencial 2x40A 30mA) + Alarma y CCTV',
      ],
    },
    galeria: {
      id: 'galeria',
      nombre: isEn ? 'Semi-Covered Gallery (8.60 x 6.30 m)' : 'Galería Semicubierta (aprox. 8,6 m + 6,3 m frente)',
      circuito: 'IUG • TUG1',
      area: '45.9 m²',
      descripcion: isEn
        ? 'Semi-covered outdoor gallery with 4 bidirectional LED GU10 wall sconces (at 2.20 m) commanded by 2 independent switches.'
        : 'Galería semicubierta con 4 apliques exteriores bidireccionales de pared doble dicro LED GU10 (a 2,20 m) comandados por 2 llaves simples (una por frente este y una norte).',
      iluminacion: [
        isEn ? '4x Exterior bidirectional LED GU10 wall sconces at 2.20m (IUG)' : '4x Apliques exteriores bidireccionales doble dicro LED GU10 a 2,20 m de altura (IUG)',
        isEn ? '2x Single-pole switches (one per front)' : '2x Llaves simples de comando (una para frente este y una para frente norte)',
      ],
      tomas: [
        isEn ? 'Outdoor perimeter connection point with weatherproof cover' : 'Conexión de tomas con tapas estancas herméticas para intemperie',
      ],
      seguridad: [
        isEn ? '2x Dahua 2MP bullet cameras covering east and north gallery perimeters' : '2x Cámaras Dahua bullet 2MP 1080p cubriendo frentes de galería',
      ],
    },
    exterior: {
      id: 'exterior',
      nombre: isEn ? 'Entrance, Gate & Water Pump' : 'Ingreso, Portón Automático y Bomba',
      circuito: 'IUG • TUE1 • TUE2',
      area: 'Perímetro Exterior',
      descripcion: isEn
        ? 'Entrance luminaire, automatic sliding gate motor SEG CH600 1/3 HP (TUE1), and Lüsqtoff 0.5 HP booster pump with automatic float (TUE2).'
        : 'Aplique bidireccional de ingreso (IUG), motorreductor de portón corredizo SEG CH600 1/3 HP con fotocélulas en TUE1, y bomba elevadora Lüsqtoff 0,5 HP con flotante Metaplast en TUE2.',
      iluminacion: [
        isEn ? '1x Exterior bidirectional LED GU10 sconce at main entrance wall at 2.20m (IUG)' : '1x Aplique exterior bidireccional doble dicro LED GU10 a 2,20 m en ingreso (IUG)',
      ],
      tomas: [
        isEn ? '1x Dedicated TUE socket for SEG CH600 1/3 HP gate motor (circuit TUE1)' : '1x Toma TUE exclusivo para motor de portón corredizo SEG CH600 1/3 HP (circuito TUE1)',
        isEn ? '1x Dedicated TUE socket for Lüsqtoff 0.5 HP water pump (circuit TUE2)' : '1x Toma TUE exclusivo para bomba periférica Lüsqtoff 0,5 HP monofásica (circuito TUE2)',
      ],
      seguridad: [
        isEn ? '2x Dahua CCTV cameras + Safety photocells + Automatic tank level float Metaplast' : '2x Cámaras Dahua bullet + Fotocélulas anti-aplastamiento en portón + Flotante automático en tanque',
      ],
    },
  }

  const activo = ambientes[selectedAmb]

  // Coordenadas exactas de las 13 bocas de luz (IUG) según plano y presupuesto
  // 8 Plafones LED interiores 18W (Candela) + 5 Apliques exteriores bidireccionales (GU10)
  const puntosLuz = [
    // 8 Plafones LED Interiores de 18 W (uno por ambiente / sub-ambiente):
    { x: 142, y: 95, amb: 'dorm1' as AmbienteId, tipo: 'plafon', label: 'Dormitorio 1 (18W cálida)' },
    { x: 125, y: 194, amb: 'bano1' as AmbienteId, tipo: 'plafon', label: 'Baño 1 (18W neutra)' },
    { x: 125, y: 272, amb: 'bano2' as AmbienteId, tipo: 'plafon', label: 'Baño 2 (18W neutra)' },
    { x: 142, y: 375, amb: 'dorm2' as AmbienteId, tipo: 'plafon', label: 'Dormitorio 2 (18W cálida)' },
    { x: 205, y: 232, amb: 'social' as AmbienteId, tipo: 'plafon', label: 'Hall de paso (18W comb.)' },
    // Estar - Comedor - Cocina: EXACTAMENTE 3 plafones (uno por sub-ambiente)
    { x: 310, y: 180, amb: 'social' as AmbienteId, tipo: 'plafon', label: 'Estar (18W cálida, comb.)' },
    { x: 310, y: 265, amb: 'social' as AmbienteId, tipo: 'plafon', label: 'Comedor (18W cálida, simple)' },
    { x: 310, y: 375, amb: 'social' as AmbienteId, tipo: 'plafon', label: 'Cocina (18W neutra, simple)' },

    // 5 Apliques LED Exteriores Bidireccionales GU10 (4 en Galería: frente norte y este; 1 en Ingreso):
    { x: 270, y: 52, amb: 'galeria' as AmbienteId, tipo: 'aplique', label: 'Galería Frente Norte 1 (Aplique)' },
    { x: 350, y: 52, amb: 'galeria' as AmbienteId, tipo: 'aplique', label: 'Galería Frente Norte 2 (Aplique)' },
    { x: 395, y: 75, amb: 'galeria' as AmbienteId, tipo: 'aplique', label: 'Galería Frente Este 1 (Aplique)' },
    { x: 395, y: 115, amb: 'galeria' as AmbienteId, tipo: 'aplique', label: 'Galería Frente Este 2 (Aplique)' },
    { x: 432, y: 155, amb: 'exterior' as AmbienteId, tipo: 'aplique', label: 'Ingreso Principal (Aplique)' },
  ]

  // Llaves de punto/combinación del plano CAD (13 módulos: 9 simples + 4 de combinación)
  const llavesLuz = [
    // Estar (2 combinación: lado acceso este y lado hall)
    { x: 388, y: 148, label: 'Comb.' },
    { x: 235, y: 190, label: 'Comb.' },
    // Comedor (1 simple)
    { x: 235, y: 228, label: '1 Ef.' },
    // Cocina (1 simple)
    { x: 235, y: 320, label: '1 Ef.' },
    // Hall de paso (2 combinación: extremos)
    { x: 205, y: 165, label: 'Comb.' },
    { x: 205, y: 300, label: 'Comb.' },
    // Dormitorio 1 (1 simple)
    { x: 95, y: 70, label: '1 Ef.' },
    // Dormitorio 2 (1 simple)
    { x: 95, y: 345, label: '1 Ef.' },
    // Baño 1 (1 simple)
    { x: 120, y: 165, label: '1 Ef.' },
    // Baño 2 (1 simple)
    { x: 120, y: 242, label: '1 Ef.' },
    // Galería (2 simples: una por frente este y una por frente norte)
    { x: 388, y: 65, label: '1 Ef.' },
    { x: 388, y: 125, label: '1 Ef.' },
    // Ingreso (1 simple junto a puerta)
    { x: 418, y: 145, label: '1 Ef.' },
  ]

  // Coordenadas exactas de los 15 tomacorrientes TUG (+ 2 módulos fijos) según plano y presupuesto
  const puntosTomas = [
    // Dormitorio 1: 3 tomas TUG (Circuito TUG2)
    { x: 76, y: 95, amb: 'dorm1' as AmbienteId, label: 'TUG Dorm 1 (Oeste)' },
    { x: 142, y: 55, amb: 'dorm1' as AmbienteId, label: 'TUG Dorm 1 (Norte)' },
    { x: 210, y: 95, amb: 'dorm1' as AmbienteId, label: 'TUG Dorm 1 (Este)' },

    // Baño 1: 1 toma TUG (Circuito TUG2)
    { x: 175, y: 175, amb: 'bano1' as AmbienteId, label: 'TUG Baño 1 (Vanitory)' },

    // Baño 2: 1 toma TUG (Circuito TUG2)
    { x: 175, y: 255, amb: 'bano2' as AmbienteId, label: 'TUG Baño 2 (Vanitory)' },

    // Dormitorio 2: 3 tomas TUG (Circuito TUG2)
    { x: 76, y: 380, amb: 'dorm2' as AmbienteId, label: 'TUG Dorm 2 (Oeste)' },
    { x: 142, y: 435, amb: 'dorm2' as AmbienteId, label: 'TUG Dorm 2 (Sur)' },
    { x: 210, y: 380, amb: 'dorm2' as AmbienteId, label: 'TUG Dorm 2 (Este)' },

    // Estar - Comedor - Cocina: EXACTAMENTE 7 bocas TUG + 2 módulos fijos (Circuito TUG1)
    // Estar (2 tomas):
    { x: 235, y: 155, amb: 'social' as AmbienteId, label: 'TUG Estar (Muro Oeste)' },
    { x: 388, y: 175, amb: 'social' as AmbienteId, label: 'TUG Estar (Muro Este)' },
    // Comedor (2 tomas):
    { x: 235, y: 245, amb: 'social' as AmbienteId, label: 'TUG Comedor (Muro Oeste)' },
    { x: 388, y: 260, amb: 'social' as AmbienteId, label: 'TUG Comedor (Muro Este)' },
    // Cocina (3 bocas + 2 módulos fijos en caja doble):
    { x: 240, y: 345, amb: 'social' as AmbienteId, label: 'TUG Cocina (Mesada)' },
    { x: 240, y: 385, amb: 'social' as AmbienteId, label: 'TUG Cocina (Doble Módulo Fijo)', doble: true },
    { x: 320, y: 435, amb: 'social' as AmbienteId, label: 'TUG Cocina (Muro Sur)' },
  ]

  return (
    <div className="rounded-3xl bg-[#0b1120] border border-slate-800 overflow-hidden shadow-2xl">
      {/* BARRA SUPERIOR DE CAPAS */}
      <div className="px-6 py-4 bg-slate-900/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#10b981]/10 border border-[#10b981]/30 text-[#10b981] flex items-center justify-center">
            <Icon icon="mdi:floor-plan" className="text-xl" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-white">
                {isEn
                  ? 'Electrical & Security Floor Plan (94 m² • Electrification Level MEDIO)'
                  : 'Plano de Distribución Eléctrica & Seguridad (94 m² • Grado MEDIO)'}
              </h3>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/30">
                PLANO REAL CAD
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {isEn
                ? '13 Lighting Outlets (IUG) • 15 Sockets (TUG + 2 modules) • 3 Dedicated TUE Lines'
                : '13 Bocas de Iluminación (IUG) • 15 Tomacorrientes (TUG + 2 módulos) • 3 Líneas Dedicadas TUE'}
            </p>
          </div>
        </div>

        {/* BOTONES DE CAPAS (COMO EN TU CAD) */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-mono text-slate-500 uppercase mr-1">
            {isEn ? 'Layers:' : 'Capas:'}
          </span>

          <button
            onClick={() => setShowIlum(!showIlum)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition-all ${
              showIlum
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                : 'bg-slate-950 text-slate-500 border-slate-800'
            }`}
          >
            <Icon icon="mdi:lightbulb-on-outline" className="text-sm" />
            <span>{isEn ? 'Lighting (13)' : 'Iluminación (13)'}</span>
          </button>

          <button
            onClick={() => setShowTomas(!showTomas)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition-all ${
              showTomas
                ? 'bg-sky-500/15 text-sky-300 border-sky-500/40'
                : 'bg-slate-950 text-slate-500 border-slate-800'
            }`}
          >
            <Icon icon="mdi:power-socket-au" className="text-sm" />
            <span>{isEn ? 'Sockets (15)' : 'Tomas (15)'}</span>
          </button>

          <button
            onClick={() => setShowSeguridad(!showSeguridad)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition-all ${
              showSeguridad
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-950 text-slate-500 border-slate-800'
            }`}
          >
            <Icon icon="mdi:shield-home-outline" className="text-sm" />
            <span>{isEn ? 'Security & TPG' : 'Seguridad & TPG'}</span>
          </button>

          <button
            onClick={() => {
              setShowIlum(true)
              setShowTomas(true)
              setShowSeguridad(true)
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
          >
            {isEn ? 'All' : 'Todo'}
          </button>
        </div>
      </div>

      {/* CUERPO PRINCIPAL: PLANO SVG A LA IZQUIERDA + MEMORIA TÉCNICA A LA DERECHA */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* PLANO ARQUITECTÓNICO INTERACTIVO */}
        <div className="lg:col-span-7 p-6 bg-[#060b16] border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between">
          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 490 480"
              className="w-full max-w-[540px] mx-auto h-auto select-none font-mono"
              role="img"
              aria-label="Plano de Planta Vivienda 66m2"
            >
              {/* CUADRÍCULA DE FONDO ESTILO CAD */}
              <defs>
                <pattern id="cadGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path
                    d="M 20 0 L 0 0 0 20"
                    fill="none"
                    stroke="#0f293a"
                    strokeWidth="0.6"
                  />
                </pattern>
              </defs>
              <rect x="0" y="0" width="490" height="480" fill="url(#cadGrid)" rx="12" />

              {/* ZONAS CLICABLES DE AMBIENTES */}
              {/* Dormitorio 1 */}
              <rect
                x="65"
                y="45"
                width="155"
                height="110"
                fill={selectedAmb === 'dorm1' ? '#10b981' : '#0f172a'}
                fillOpacity={selectedAmb === 'dorm1' ? 0.16 : 0.65}
                stroke={selectedAmb === 'dorm1' ? '#10b981' : '#475569'}
                strokeWidth={selectedAmb === 'dorm1' ? 2.2 : 1.5}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedAmb('dorm1')}
              />
              <text x="142" y="135" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="bold">
                DORMITORIO 1
              </text>

              {/* Baño 1 */}
              <rect
                x="65"
                y="155"
                width="125"
                height="78"
                fill={selectedAmb === 'bano1' ? '#10b981' : '#0f172a'}
                fillOpacity={selectedAmb === 'bano1' ? 0.16 : 0.65}
                stroke={selectedAmb === 'bano1' ? '#10b981' : '#475569'}
                strokeWidth={selectedAmb === 'bano1' ? 2.2 : 1.5}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedAmb('bano1')}
              />
              <text x="127" y="224" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="bold">
                BAÑO 1
              </text>

              {/* Baño 2 */}
              <rect
                x="65"
                y="233"
                width="125"
                height="78"
                fill={selectedAmb === 'bano2' ? '#10b981' : '#0f172a'}
                fillOpacity={selectedAmb === 'bano2' ? 0.16 : 0.65}
                stroke={selectedAmb === 'bano2' ? '#10b981' : '#475569'}
                strokeWidth={selectedAmb === 'bano2' ? 2.2 : 1.5}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedAmb('bano2')}
              />
              <text x="127" y="302" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="bold">
                BAÑO 2
              </text>

              {/* Pasillo distribuidor */}
              <rect
                x="190"
                y="155"
                width="30"
                height="156"
                fill="#0f172a"
                fillOpacity="0.45"
                stroke="#334155"
                strokeWidth="1"
              />

              {/* Dormitorio 2 */}
              <rect
                x="65"
                y="311"
                width="155"
                height="135"
                fill={selectedAmb === 'dorm2' ? '#10b981' : '#0f172a'}
                fillOpacity={selectedAmb === 'dorm2' ? 0.16 : 0.65}
                stroke={selectedAmb === 'dorm2' ? '#10b981' : '#475569'}
                strokeWidth={selectedAmb === 'dorm2' ? 2.2 : 1.5}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedAmb('dorm2')}
              />
              <text x="142" y="340" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="bold">
                DORMITORIO 2
              </text>

              {/* Galería Semicubierta (arriba derecha) */}
              <rect
                x="220"
                y="45"
                width="180"
                height="93"
                fill={selectedAmb === 'galeria' ? '#10b981' : '#0f172a'}
                fillOpacity={selectedAmb === 'galeria' ? 0.16 : 0.35}
                stroke={selectedAmb === 'galeria' ? '#10b981' : '#475569'}
                strokeWidth={selectedAmb === 'galeria' ? 2.2 : 1.4}
                strokeDasharray="5 3"
                className="cursor-pointer transition-all"
                onClick={() => setSelectedAmb('galeria')}
              />
              <text x="310" y="65" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontWeight="bold">
                GALERÍA (45,9 m²)
              </text>

              {/* Estar - Comedor - Cocina (abajo derecha) */}
              <rect
                x="220"
                y="138"
                width="180"
                height="308"
                fill={selectedAmb === 'social' ? '#10b981' : '#0f172a'}
                fillOpacity={selectedAmb === 'social' ? 0.16 : 0.65}
                stroke={selectedAmb === 'social' ? '#10b981' : '#475569'}
                strokeWidth={selectedAmb === 'social' ? 2.2 : 1.8}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedAmb('social')}
              />
              <text x="305" y="222" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="bold">
                ESTAR - COMEDOR
              </text>
              <text x="305" y="312" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="bold">
                COCINA
              </text>

              {/* Muro / Línea límite exterior derecha + Portón */}
              <line x1="415" y1="35" x2="415" y2="455" stroke="#475569" strokeWidth="1.5" />
              <g
                onClick={() => setSelectedAmb('exterior')}
                className="cursor-pointer"
              >
                <rect
                  x="418"
                  y="130"
                  width="54"
                  height="80"
                  rx="8"
                  fill={selectedAmb === 'exterior' ? '#10b981' : '#0f172a'}
                  fillOpacity={selectedAmb === 'exterior' ? 0.2 : 0.5}
                  stroke={selectedAmb === 'exterior' ? '#10b981' : '#334155'}
                  strokeWidth="1.2"
                />
                <text x="445" y="195" textAnchor="middle" fill="#94a3b8" fontSize="8" fontWeight="bold">
                  EXTERIOR
                </text>
              </g>

              {/* CAPA 1: BOCAS DE ILUMINACIÓN (8 Plafones interiores + 5 Apliques exteriores) */}
              {showIlum && (
                <g>
                  {puntosLuz.map((p, i) => (
                    <g
                      key={`luz-${i}`}
                      onClick={() => setSelectedAmb(p.amb)}
                      className="cursor-pointer"
                    >
                      {p.tipo === 'aplique' ? (
                        /* Aplique exterior bidireccional (GU10) a 2,20 m en muro */
                        <g>
                          <rect
                            x={p.x - 4}
                            y={p.y - 4}
                            width="8"
                            height="8"
                            rx="1.5"
                            fill="#f59e0b"
                            stroke="#fef08a"
                            strokeWidth="1.2"
                          />
                          {/* Haces de luz bidireccional arriba y abajo */}
                          <line x1={p.x} y1={p.y - 4} x2={p.x} y2={p.y - 8} stroke="#fde047" strokeWidth="1.4" />
                          <line x1={p.x} y1={p.y + 4} x2={p.x} y2={p.y + 8} stroke="#fde047" strokeWidth="1.4" />
                        </g>
                      ) : (
                        /* Plafón LED cuadrado de techo 18 W (⊗) */
                        <g>
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r="7.5"
                            fill="#f59e0b"
                            fillOpacity="0.22"
                            stroke="#fbbf24"
                            strokeWidth="1.6"
                          />
                          <line
                            x1={p.x - 5}
                            y1={p.y - 5}
                            x2={p.x + 5}
                            y2={p.y + 5}
                            stroke="#fbbf24"
                            strokeWidth="1.4"
                          />
                          <line
                            x1={p.x + 5}
                            y1={p.y - 5}
                            x2={p.x - 5}
                            y2={p.y + 5}
                            stroke="#fbbf24"
                            strokeWidth="1.4"
                          />
                        </g>
                      )}
                    </g>
                  ))}

                  {llavesLuz.map((ll, i) => (
                    <g key={`llave-${i}`}>
                      <circle
                        cx={ll.x}
                        cy={ll.y}
                        r="3"
                        fill="#020617"
                        stroke="#fde047"
                        strokeWidth="1.2"
                      />
                      <line
                        x1={ll.x + 2}
                        y1={ll.y + 1.5}
                        x2={ll.x + 7}
                        y2={ll.y + 5}
                        stroke="#fde047"
                        strokeWidth="1.1"
                      />
                    </g>
                  ))}
                </g>
              )}

              {/* CAPA 2: TOMACORRIENTES (15 Bocas TUG + 2 módulos fijos) */}
              {showTomas && (
                <g>
                  {puntosTomas.map((t, i) => (
                    <g
                      key={`toma-${i}`}
                      onClick={() => setSelectedAmb(t.amb)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={t.x - 4.5}
                        y={t.y - 4.5}
                        width={(t as { doble?: boolean }).doble ? 14 : 9}
                        height="9"
                        rx="2"
                        fill="#0284c7"
                        stroke="#38bdf8"
                        strokeWidth="1.4"
                      />
                      {(t as { doble?: boolean }).doble && (
                        <line
                          x1={t.x + 2.5}
                          y1={t.y - 4.5}
                          x2={t.x + 2.5}
                          y2={t.y + 4.5}
                          stroke="#38bdf8"
                          strokeWidth="1"
                        />
                      )}
                    </g>
                  ))}
                </g>
              )}

              {/* CAPA 3: TABLERO TPG, CARGAS ESPECIALES Y SEGURIDAD */}
              {showSeguridad && (
                <g>
                  {/* Tablero Principal TPG (en centro muro divisor tal como en plano) */}
                  <g onClick={() => setSelectedAmb('social')} className="cursor-pointer">
                    <rect
                      x="220"
                      y="206"
                      width="34"
                      height="16"
                      rx="3"
                      fill="#10b981"
                      stroke="#ecfdf5"
                      strokeWidth="1.2"
                    />
                    <text
                      x="237"
                      y="217"
                      textAnchor="middle"
                      fill="#020617"
                      fontSize="7.5"
                      fontWeight="bold"
                    >
                      TPG
                    </text>
                  </g>

                  {/* Horno Eléctrico & Aire Acondicionado (C5 TUE) */}
                  <g onClick={() => setSelectedAmb('social')} className="cursor-pointer">
                    <polygon
                      points="378,215 385,227 371,227"
                      fill="#f59e0b"
                      stroke="#fef3c7"
                      strokeWidth="1"
                    />
                    <text x="352" y="224" fill="#fbbf24" fontSize="7" fontWeight="bold">
                      TUE
                    </text>
                  </g>

                  {/* Cámaras Dahua + Central Suri */}
                  <circle cx="228" cy="128" r="4.5" fill="#a855f7" stroke="#f3e8ff" strokeWidth="1" />
                  <circle cx="406" cy="438" r="4.5" fill="#a855f7" stroke="#f3e8ff" strokeWidth="1" />
                  <circle cx="406" cy="145" r="4.5" fill="#a855f7" stroke="#f3e8ff" strokeWidth="1" />

                  {/* Portón Automático */}
                  <g onClick={() => setSelectedAmb('exterior')} className="cursor-pointer">
                    <rect
                      x="411"
                      y="330"
                      width="8"
                      height="55"
                      rx="2"
                      fill="#10b981"
                      stroke="#a7f3d0"
                      strokeWidth="1"
                    />
                    <text
                      x="445"
                      y="360"
                      textAnchor="middle"
                      fill="#34d399"
                      fontSize="7.5"
                      fontWeight="bold"
                    >
                      PORTÓN AUT.
                    </text>
                  </g>
                </g>
              )}
            </svg>
          </div>

          {/* LEYENDA DE SIMBOLOGÍA */}
          <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-400">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-amber-400/30 border border-amber-400 inline-block" />
                8 Plafones LED (18W)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-3 bg-amber-500 border border-yellow-200 inline-block rounded-xs" />
                5 Apliques Ext. (Bidirecc.)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-sky-600 border border-sky-300 inline-block" />
                15 Tomas TUG (+2 mod.)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" />
                TPG / Tablero
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-purple-500 inline-block" />
                CCTV / Alarma
              </span>
            </div>
            <span className="text-slate-500">
              {isEn ? 'Click any room to inspect' : 'Tocá cualquier ambiente'}
            </span>
          </div>
        </div>

        {/* PANEL DERECHO: MEMORIA DESCRIPTIVA DEL AMBIENTE SELECCIONADO */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[#0b1120]">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold">
                {activo.circuito}
              </span>
              <span className="text-xs font-mono text-slate-400">
                {isEn ? 'Area:' : 'Superficie:'} <strong className="text-white">{activo.area}</strong>
              </span>
            </div>

            <div>
              <h4 className="text-2xl font-black text-white tracking-tight">{activo.nombre}</h4>
              <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                {activo.descripcion}
              </p>
            </div>

            {/* BLOQUE ILUMINACIÓN */}
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-bold uppercase">
                <Icon icon="mdi:lightbulb-on-outline" className="text-base" />
                <span>{isEn ? 'Lighting Outlets (IUG)' : 'Bocas de Iluminación (IUG)'}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {activo.iluminacion.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* BLOQUE TOMACORRIENTES */}
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-sky-400 text-xs font-mono font-bold uppercase">
                <Icon icon="mdi:power-socket-au" className="text-base" />
                <span>{isEn ? 'Sockets & Power Lines' : 'Tomacorrientes & Cargas'}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {activo.tomas.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-sky-400 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* BLOQUE SEGURIDAD Y CONTROL */}
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold uppercase">
                <Icon icon="mdi:shield-check-outline" className="text-base" />
                <span>{isEn ? 'Security & Automation' : 'Seguridad & Automatización'}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {activo.seguridad.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RESUMEN TOTAL DE BOCAS DE LA OBRA */}
          <div className="pt-4 border-t border-slate-800 grid grid-cols-3 gap-2 text-center font-mono">
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-base font-black text-amber-400">13</div>
              <div className="text-[10px] text-slate-400 uppercase leading-tight">8 Plafones + 5 Apliques</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-base font-black text-sky-400">15</div>
              <div className="text-[10px] text-slate-400 uppercase leading-tight">Tomas TUG (+2 mod.)</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-base font-black text-emerald-400">3</div>
              <div className="text-[10px] text-slate-400 uppercase leading-tight">Tomas TUE Dedicados</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}