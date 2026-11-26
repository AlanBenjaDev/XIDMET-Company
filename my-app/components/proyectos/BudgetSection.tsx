'use client'

import React, { useState } from 'react'
import { Icon } from '@iconify/react'

interface BudgetItem {
  id: number
  description: string
  unit: string
  quantity: number
  unitPriceARS: number
  subtotalARS: number
  fuente: string
}

interface BudgetCategory {
  id: string
  code: string
  name: string
  icon: string
  subtotalARS: number
  items: BudgetItem[]
}

const BUDGET_DATA: BudgetCategory[] = [
  {
    id: 'rubro-a',
    code: 'A',
    name: 'A. Acometida, tableros y puesta a tierra',
    icon: 'mdi:transmission-tower',
    subtotalARS: 509185.92,
    items: [
      { id: 1, description: 'Caja para medidor de pilar monofásico Conextube (mod. 09022)', unit: 'u', quantity: 1, unitPriceARS: 11558.00, subtotalARS: 11558.00, fuente: 'Cruzzolin (tienda online)' },
      { id: 2, description: 'Cable subterráneo 3 x 6 mm² Conduelec, rollo de 15 m (línea pilar–tablero: fase, neutro y tierra)', unit: 'rollo', quantity: 1, unitPriceARS: 189480.00, subtotalARS: 189480.00, fuente: 'Mercado Libre Arg.' },
      { id: 3, description: 'Caño PVC rígido 22 mm x 3 m (línea seccional)', unit: 'tira', quantity: 4, unitPriceARS: 5000.00, subtotalARS: 20000.00, fuente: 'Easy' },
      { id: 4, description: 'Caja para térmicas de embutir DIN 4 módulos Genrod (tablero principal)', unit: 'u', quantity: 1, unitPriceARS: 9395.00, subtotalARS: 9395.00, fuente: 'Mercado Libre Arg.' },
      { id: 5, description: 'Interruptor termomagnético 2x32 A curva C 4,5 kA Schneider (general)', unit: 'u', quantity: 1, unitPriceARS: 20400.00, subtotalARS: 20400.00, fuente: 'Mercado Libre Arg.' },
      { id: 6, description: 'Caja plástica de embutir 12 módulos (tablero seccional)', unit: 'u', quantity: 1, unitPriceARS: 17999.00, subtotalARS: 17999.00, fuente: 'Mercado Libre Arg.' },
      { id: 7, description: 'Interruptor diferencial 2x40 A 30 mA Easy9 Schneider', unit: 'u', quantity: 1, unitPriceARS: 96000.00, subtotalARS: 96000.00, fuente: 'Easy' },
      { id: 8, description: 'Interruptor termomagnético 2x10 A SICA (IUG)', unit: 'u', quantity: 1, unitPriceARS: 10995.00, subtotalARS: 10995.00, fuente: 'Easy' },
      { id: 9, description: 'Interruptor termomagnético 2x16 A 6 kA SICA (TUG1, TUG2, TUE1, TUE2)', unit: 'u', quantity: 4, unitPriceARS: 14495.00, subtotalARS: 57980.00, fuente: 'Easy' },
      { id: 10, description: 'Jabalina 5/8" x 1,5 m con cable verde/amarillo Genrod', unit: 'u', quantity: 1, unitPriceARS: 70000.00, subtotalARS: 70000.00, fuente: 'Easy' },
      { id: 11, description: 'Caja de inspección estanca PVC 15x15 cm Genrod (jabalina)', unit: 'u', quantity: 1, unitPriceARS: 5378.92, subtotalARS: 5378.92, fuente: 'Mercado Libre Arg.' }
    ]
  },
  {
    id: 'rubro-b',
    code: 'B',
    name: 'B. Cableado y cañerías de la instalación eléctrica',
    icon: 'mdi:cable-data',
    subtotalARS: 874267.13,
    items: [
      { id: 12, description: 'Cable unipolar 1,5 mm² IMSA Plastix CF (iluminación)', unit: 'm', quantity: 164, unitPriceARS: 692.90, subtotalARS: 113635.60, fuente: 'Easy (rollo 100 m)' },
      { id: 13, description: 'Cable unipolar 2,5 mm² IMSA Plastix CF (tomas y TUE: fase y neutro)', unit: 'm', quantity: 226, unitPriceARS: 1068.90, subtotalARS: 241571.40, fuente: 'Easy (rollo 100 m)' },
      { id: 14, description: 'Cable unipolar 2,5 mm² verde/amarillo IMSA (conductor de protección)', unit: 'm', quantity: 164, unitPriceARS: 1068.90, subtotalARS: 175299.60, fuente: 'Easy (rollo 100 m)' },
      { id: 15, description: 'Caño PVC rígido 20 mm (3/4") x 3 m Genrod', unit: 'tira', quantity: 45, unitPriceARS: 4000.00, subtotalARS: 180000.00, fuente: 'Easy' },
      { id: 16, description: 'Caño corrugado 3/4" x 25 m Genrod (alarma y CCTV)', unit: 'rollo', quantity: 4, unitPriceARS: 13000.00, subtotalARS: 52000.00, fuente: 'Easy' },
      { id: 17, description: 'Caja octogonal embutir 12x12x5 cm Genrod', unit: 'u', quantity: 8, unitPriceARS: 500.00, subtotalARS: 4000.00, fuente: 'Easy' },
      { id: 18, description: 'Caja rectangular embutir 10x5x5 cm Genrod', unit: 'u', quantity: 26, unitPriceARS: 500.00, subtotalARS: 13000.00, fuente: 'Easy' },
      { id: 19, description: 'Caja de paso/derivación plástica 10x10 cm Genrod', unit: 'u', quantity: 6, unitPriceARS: 5000.00, subtotalARS: 30000.00, fuente: 'Easy' },
      { id: 20, description: 'Materiales menores: curvas, boquillas, uniones, conectores, cinta (global 8% del rubro B)', unit: 'global', quantity: 1, unitPriceARS: 64760.53, subtotalARS: 64760.53, fuente: 'Estimación XIDMET' }
    ]
  },
  {
    id: 'rubro-c',
    code: 'C',
    name: 'C. Llaves, tomacorrientes y artefactos',
    icon: 'mdi:power-socket-eu',
    subtotalARS: 452119.00,
    items: [
      { id: 21, description: 'Llave simple armada Kalop Civil blanca 10 A (placa + bastidor + módulo + 2 tapones)', unit: 'u', quantity: 9, unitPriceARS: 4950.00, subtotalARS: 44550.00, fuente: 'Mercado Libre Arg.' },
      { id: 22, description: 'Llave de combinación armada 1 punto Kalop Civil blanca (placa + bastidor + módulo + 2 tapones)', unit: 'u', quantity: 4, unitPriceARS: 6200.00, subtotalARS: 24800.00, fuente: 'Mercado Libre Arg.' },
      { id: 23, description: 'Módulo toma 2P+T Kalop Civil blanco 10 A, pack x5 (20 módulos: 17 TUG + 3 TUE)', unit: 'pack', quantity: 4, unitPriceARS: 11140.00, subtotalARS: 44560.00, fuente: 'Mercado Libre Arg.' },
      { id: 24, description: 'Tapa Kalop Civil + bastidor universal 3 módulos + 2 tapones (cajas sin llave armada)', unit: 'u', quantity: 13, unitPriceARS: 5248.00, subtotalARS: 68224.00, fuente: 'Mercado Libre Arg.' },
      { id: 25, description: 'Plafón LED cuadrado 18 W luz cálida Candela (8 bocas interiores)', unit: 'u', quantity: 8, unitPriceARS: 8995.00, subtotalARS: 71960.00, fuente: 'Easy' },
      { id: 26, description: 'Aplique bidireccional exterior de pared, doble dicro LED GU10 (galería e ingreso)', unit: 'u', quantity: 5, unitPriceARS: 39605.00, subtotalARS: 198025.00, fuente: 'Mercado Libre Arg.' }
    ]
  },
  {
    id: 'rubro-d',
    code: 'D',
    name: 'D. Seguridad y automatización',
    icon: 'mdi:shield-lock-outline',
    subtotalARS: 1336762.25,
    items: [
      { id: 27, description: 'Kit alarma domiciliaria Cem Suri500 (central, teclado, batería, 3 sensores PIR y 2 sirenas; cubre 5 zonas)', unit: 'kit', quantity: 1, unitPriceARS: 245978.29, subtotalARS: 245978.29, fuente: 'Mercado Libre Arg.' },
      { id: 28, description: 'Pack x5 sensores magnéticos pre-cableados NC Integra, puerta y ventanas (en serie, una sola zona perimetral)', unit: 'pack', quantity: 1, unitPriceARS: 19433.00, subtotalARS: 19433.00, fuente: 'Mercado Libre Arg.' },
      { id: 29, description: 'Cable de alarma/portero 4 pares (8 hilos) Signotel, rollo de 50 m', unit: 'rollo', quantity: 2, unitPriceARS: 46000.00, subtotalARS: 92000.00, fuente: 'Mercado Libre Arg.' },
      { id: 30, description: 'XVR Dahua 4 canales', unit: 'u', quantity: 1, unitPriceARS: 91000.00, subtotalARS: 91000.00, fuente: 'Guía de la actividad' },
      { id: 31, description: 'Cámara Dahua bullet 2 MP 1080p (B1A21P)', unit: 'u', quantity: 4, unitPriceARS: 33299.00, subtotalARS: 133196.00, fuente: 'Mercado Libre Arg.' },
      { id: 32, description: 'Disco rígido WD Purple 1 TB para videovigilancia', unit: 'u', quantity: 1, unitPriceARS: 198574.00, subtotalARS: 198574.00, fuente: 'Mercado Libre Arg.' },
      { id: 33, description: 'Cable UTP Cat5e 100% cobre ATG exterior (CCTV), bobina de 50 m: video y alimentación de cámaras', unit: 'bobina', quantity: 1, unitPriceARS: 63280.00, subtotalARS: 63280.00, fuente: 'Mercado Libre Arg.' },
      { id: 34, description: 'Fuente 12 V 5 A switching con splitter de 4 salidas (cámaras)', unit: 'u', quantity: 1, unitPriceARS: 19498.00, subtotalARS: 19498.00, fuente: 'Mercado Libre Arg.' },
      { id: 35, description: 'Balun par video + alimentación CCTV RJ45, HD-CVI/TVI/AHD (par: 1 par por cámara)', unit: 'par', quantity: 4, unitPriceARS: 8210.99, subtotalARS: 32843.96, fuente: 'Mercado Libre Arg.' },
      { id: 36, description: 'Sensor de humo', unit: 'u', quantity: 4, unitPriceARS: 22095.75, subtotalARS: 88383.00, fuente: 'Guía de la actividad' },
      { id: 37, description: 'Interruptor flotante automático para tanque Metaplast, 220 V 16 A, cable de 1,5 m (control de nivel de la bomba)', unit: 'u', quantity: 1, unitPriceARS: 8949.00, subtotalARS: 8949.00, fuente: 'Mercado Libre Arg.' },
      { id: 38, description: 'Bomba periférica 0,5 HP Lüsqtoff CPM150, monofásica 220 V (circuito TUE2)', unit: 'u', quantity: 1, unitPriceARS: 62000.00, subtotalARS: 62000.00, fuente: 'Mercado Libre Arg.' },
      { id: 39, description: 'Motor portón corredizo SEG CH600 1/3 HP 220 V, hasta 600 kg (incluye cremallera, 2 controles remotos y kit de instalación)', unit: 'kit', quantity: 1, unitPriceARS: 253555.00, subtotalARS: 253555.00, fuente: 'Mercado Libre Arg.' },
      { id: 40, description: 'Fotocélula de seguridad para portón automático (par: emisor y receptor)', unit: 'par', quantity: 1, unitPriceARS: 28072.00, subtotalARS: 28072.00, fuente: 'Mercado Libre Arg.' }
    ]
  }
]

const MANO_DE_OBRA_ITEMS = [
  { concepto: 'Canalización embutida de PVC (51 a 100 bocas)', cant: '57 bocas', unitPrice: 56300, subtotal: 3209100.00, obs: '57 bocas: 28 iluminación con llaves, 19 tomas y 10 tablero (5 circuitos x 2)' },
  { concepto: 'Cableado en obra nueva (51 a 100 bocas)', cant: '57 bocas', unitPrice: 36600, subtotal: 2086200.00, obs: 'Se suma a la canalización, según tabla Electro Instalador' },
  { concepto: 'Colocación de artefacto tipo (plafón LED interior)', cant: '8 u', unitPrice: 32700, subtotal: 261600.00, obs: '8 plafones LED Candela 18W interiores' },
  { concepto: 'Colocación de luminaria exterior de aplicar en muro', cant: '5 u', unitPrice: 45400, subtotal: 227000.00, obs: '4 en galería semicubierta + 1 en ingreso' },
  { concepto: 'Acometida monofásica (doble aislación, sin jabalina)', cant: '1 u', unitPrice: 239400, subtotal: 239400.00, obs: 'Montaje pilar a tablero principal' },
  { concepto: 'Puesta a tierra: hincado de jabalina, caja de inspección y conexión', cant: '1 u', unitPrice: 112300, subtotal: 112300.00, obs: 'Jabalina 5/8" x 1,5m + morceto + caja PVC 15x15' },
  { concepto: 'Instalación de alarma, cámaras, sensores, motor y bomba', cant: '4.5 jornadas', unitPrice: 111000, subtotal: 499500.00, obs: 'Oficial especializado $66.816 + ayudante $44.184 por jornada de 8h' }
]

export default function BudgetSection() {
  const [currency, setCurrency] = useState<'ARS' | 'USD'>('ARS')
  const [expandedCategory, setExpandedCategory] = useState<string>('rubro-a')
  const [selectedPaymentMode, setSelectedPaymentMode] = useState<'efectivo' | 'debito' | 'cuotas'>('efectivo')

  const TASA_USD = 1250 // Tipo de cambio de referencia

  // Totales oficiales del presupuesto
  const totalMaterialesARS = 3172334.30
  const subtotalManoObraARS = 6635100.00
  const desgasteHerramientasARS = 331755.00 // 5% de mano de obra
  const fleteTrasladoARS = 95170.03 // 3% de materiales
  const totalDeListaARS = 10234359.33

  const formasPago = {
    efectivo: {
      titulo: 'Efectivo (Un solo pago)',
      descuento: '15% de Descuento',
      total: 8699205.43,
      sena30: 2609761.63,
      saldo70: 6089443.80,
      badge: 'Mayor Ahorro'
    },
    debito: {
      titulo: 'Débito o Crédito (1 Pago)',
      descuento: '10% de Descuento',
      total: 9210923.40,
      sena30: 2763277.02,
      saldo70: 6447646.38,
      badge: 'Pago Digital'
    },
    cuotas: {
      titulo: 'Crédito en Cuotas',
      descuento: 'Precio de Lista (Sin Descuento)',
      total: 10234359.33,
      sena30: 3070307.80,
      saldo70: 7164051.53,
      badge: 'Financiado',
      cuotas3: 2388017.18,
      cuotas6: 1194008.59,
      cuotas12: 597004.29
    }
  }

  const formatPrice = (valARS: number) => {
    if (currency === 'USD') {
      const valUSD = Math.round(valARS / TASA_USD)
      return `US$ ${valUSD.toLocaleString('en-US')}`
    }
    return `$ ${valARS.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  return (
    <div className="w-full bg-[#0a0f1d] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
      
      {/* CABECERA OFICIAL DEL DOCUMENTO DE PRESUPUESTO */}
      <div className="bg-[#0f172a] border-b border-slate-800 p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-[#10b981]/15 text-[#34d399] font-mono font-bold uppercase tracking-wider">
              Presupuesto Oficial XIDMET S.A.
            </span>
            <span className="text-slate-400 font-mono text-[11px]">
              CUIT 20-38123456-9 • San Martín 123, Tanti, Córdoba
            </span>
          </div>
          <div className="text-slate-400 font-mono text-[11px]">
            Fecha: <span className="text-white font-bold">10/11/2026</span> • Tel: <span className="text-emerald-400 font-bold">(+54) 3518051946</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-[#10b981] text-xs font-mono font-bold tracking-[0.25em] uppercase mb-1">
              PRESUPUESTO DE MATERIALES, MANO DE OBRA Y EQUIPAMIENTO
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Vivienda Unifamiliar: Instalación Eléctrica, Alarma, CCTV y Portón Automático
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-4xl leading-relaxed">
              Superficie considerada: <strong className="text-white">94 m²</strong> (71,4 m² cubiertos + 45,9 m² semicubiertos / 2). 
              Grado de electrificación <strong className="text-emerald-400">MEDIO</strong> según Manual AEA 90364-7-770 y Ley Provincial 10.281 de Seguridad Eléctrica (ERSeP).
            </p>
          </div>

          {/* Selector de Moneda */}
          <div className="flex items-center bg-slate-900 border border-slate-700/80 rounded-xl p-1 shrink-0 self-start lg:self-center">
            <button
              onClick={() => setCurrency('ARS')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                currency === 'ARS'
                  ? 'bg-[#10b981] text-[#020617] shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ARS ($)
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                currency === 'USD'
                  ? 'bg-[#10b981] text-[#020617] shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              USD (US$)
            </button>
          </div>
        </div>
      </div>

      {/* TARJETA DESTACADA DEL MONTO TOTAL Y RESUMEN ECONÓMICO */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-950 via-[#06182c] to-slate-950 border-b border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6 space-y-3">
            <span className="text-xs font-mono font-bold text-[#34d399] uppercase tracking-widest block">
              TOTAL DE LISTA (Presupuesto Completo Oficial)
            </span>
            <div className="text-3xl sm:text-5xl font-black text-white font-mono tracking-tight">
              {formatPrice(totalDeListaARS)}
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Incluye los 40 ítems de materiales y equipos (rubros A a D), mano de obra homologada según Electro Instalador N° 240 (57 bocas), 
              desgaste de máquinas (5%) y flete/traslado (3%). Precios finales con impuestos.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Materiales (A-D)</span>
              <span className="text-xs sm:text-sm font-black text-white font-mono block mt-1">
                {formatPrice(totalMaterialesARS)}
              </span>
              <span className="text-[9px] text-[#34d399]">31.0% del total</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Mano de Obra</span>
              <span className="text-xs sm:text-sm font-black text-sky-400 font-mono block mt-1">
                {formatPrice(subtotalManoObraARS)}
              </span>
              <span className="text-[9px] text-sky-300">57 bocas calculadas</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Herramientas (5%)</span>
              <span className="text-xs sm:text-sm font-black text-amber-400 font-mono block mt-1">
                {formatPrice(desgasteHerramientasARS)}
              </span>
              <span className="text-[9px] text-amber-300">Amortización</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Flete / Viáticos (3%)</span>
              <span className="text-xs sm:text-sm font-black text-rose-400 font-mono block mt-1">
                {formatPrice(fleteTrasladoARS)}
              </span>
              <span className="text-[9px] text-rose-300">Traslado materiales</span>
            </div>
          </div>

        </div>
      </div>

      {/* SECCIÓN 9: FORMAS DE PAGO CON SEÑA Y SALDO */}
      <div className="p-6 bg-[#030712] border-b border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon icon="mdi:credit-card-check-outline" className="text-xl text-[#10b981]" />
            <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider font-mono">
              Formas de Pago & Planes de Financiación (Seña 30% / Saldo 70%)
            </h4>
          </div>
          <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">
            Seña antes de iniciar • Saldo al finalizar
          </span>
        </div>

        {/* Botones de modalidad */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          {(['efectivo', 'debito', 'cuotas'] as const).map((mode) => {
            const data = formasPago[mode]
            const isSelected = selectedPaymentMode === mode

            return (
              <button
                key={mode}
                onClick={() => setSelectedPaymentMode(mode)}
                className={`p-4 rounded-2xl border text-left transition-all relative ${
                  isSelected
                    ? 'bg-slate-900 border-[#10b981] shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-white">{data.titulo}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded font-mono ${
                    mode === 'efectivo' ? 'bg-emerald-500/20 text-emerald-300' :
                    mode === 'debito' ? 'bg-sky-500/20 text-sky-300' :
                    'bg-amber-500/20 text-amber-300'
                  }`}>
                    {data.descuento}
                  </span>
                </div>
                
                <div className="text-xl font-mono font-black text-white mb-3">
                  {formatPrice(data.total)}
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono pt-2 border-t border-slate-800">
                  <div>
                    <span className="text-slate-500 block">Seña 30%:</span>
                    <span className="font-bold text-[#10b981]">{formatPrice(data.sena30)}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Saldo 70%:</span>
                    <span className="font-bold text-slate-300">{formatPrice(data.saldo70)}</span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Si se selecciona crédito en cuotas, mostramos las alternativas de cuotas sin interés */}
        {selectedPaymentMode === 'cuotas' && (
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs">
            <span className="text-[11px] font-bold text-amber-400 block mb-2 font-mono uppercase">
              Opciones de Cuotas para el Saldo (con Bancor Cuotazas / Tarjeta Cordobesa):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-300 font-bold">3 cuotas de:</span>
                <span className="font-mono font-black text-white">{formatPrice(formasPago.cuotas.cuotas3)}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-300 font-bold">6 cuotas de:</span>
                <span className="font-mono font-black text-white">{formatPrice(formasPago.cuotas.cuotas6)}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-300 font-bold">12 cuotas de:</span>
                <span className="font-mono font-black text-white">{formatPrice(formasPago.cuotas.cuotas12)}</span>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 mt-2">
              * Financiación sujeta a condiciones bancarias. Los descuentos del 15% y 10% no son acumulables con pago en cuotas.
            </p>
          </div>
        )}
      </div>

      {/* DESGLOSE DETALLADO DE MATERIALES (RUBROS A, B, C, D) */}
      <div className="p-6 bg-[#030712] space-y-4">
        <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider font-mono mb-2">
          Cómputo Detallado de Materiales y Equipos (Rubros A al D)
        </h4>

        {BUDGET_DATA.map((cat) => {
          const isExpanded = expandedCategory === cat.id

          return (
            <div 
              key={cat.id} 
              className="border border-slate-800 rounded-2xl bg-slate-900/50 overflow-hidden transition-all"
            >
              <button
                onClick={() => setExpandedCategory(isExpanded ? '' : cat.id)}
                className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-slate-800 text-[#10b981] border border-slate-700/60">
                    <Icon icon={cat.icon} className="text-xl" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-white block">{cat.name}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{cat.items.length} ítems cotizados</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <span className="text-sm font-mono font-bold text-[#34d399]">
                    {formatPrice(cat.subtotalARS)}
                  </span>
                  <Icon 
                    icon="mdi:chevron-down" 
                    className={`text-slate-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} 
                  />
                </div>
              </button>

              {isExpanded && (
                <div className="p-4 border-t border-slate-800/80 bg-slate-950/70 overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse font-sans min-w-[650px]">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-mono text-[10px] uppercase">
                        <th className="py-2 px-2 text-center w-10">N°</th>
                        <th className="py-2 px-3">Descripción Oficial</th>
                        <th className="py-2 px-2 text-center">Unidad</th>
                        <th className="py-2 px-2 text-center">Cant.</th>
                        <th className="py-2 px-3 text-right">P. Unitario</th>
                        <th className="py-2 px-3 text-right">Subtotal</th>
                        <th className="py-2 px-3 text-right text-slate-500">Fuente</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40">
                      {cat.items.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-900/40 transition-colors">
                          <td className="py-2 px-2 text-center font-mono text-slate-500">{item.id}</td>
                          <td className="py-2 px-3 text-slate-200">{item.description}</td>
                          <td className="py-2 px-2 text-center text-slate-400 font-mono text-[11px]">{item.unit}</td>
                          <td className="py-2 px-2 text-center text-white font-mono font-bold">{item.quantity}</td>
                          <td className="py-2 px-3 text-right text-slate-400 font-mono">{formatPrice(item.unitPriceARS)}</td>
                          <td className="py-2 px-3 text-right font-mono font-bold text-[#10b981]">{formatPrice(item.subtotalARS)}</td>
                          <td className="py-2 px-3 text-right text-[10px] text-slate-400 font-mono">{item.fuente}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t border-slate-700 bg-slate-900/40 font-mono font-bold text-white text-xs">
                        <td colSpan={5} className="py-2.5 px-3 text-right uppercase text-slate-400">Subtotal {cat.code}:</td>
                        <td className="py-2.5 px-3 text-right text-[#34d399]">{formatPrice(cat.subtotalARS)}</td>
                        <td></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* SECCIÓN 7: MANO DE OBRA, FLETE Y DESGASTE */}
      <div className="p-6 bg-[#091124] border-t border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon icon="mdi:account-hard-hat" className="text-xl text-sky-400" />
            <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider font-mono">
              7. Mano de Obra Homologada (Revista Electro Instalador N° 240)
            </h4>
          </div>
          <span className="text-xs font-mono font-bold text-sky-400">
            Subtotal: {formatPrice(subtotalManoObraARS)}
          </span>
        </div>

        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
          Cómputo de 57 bocas según tabla de equivalencias de la revista Electro Instalador (sep. 2026): 1 toma o punto = 1 boca; 
          2 puntos de combinación = 4 bocas; tablero = 2 bocas por circuito (5 circuitos x 2 = 10 bocas).
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/70 mb-4">
          <table className="w-full text-left text-xs border-collapse min-w-[650px]">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-mono text-[10px] uppercase">
                <th className="py-2 px-3">Concepto</th>
                <th className="py-2 px-2 text-center">Cant.</th>
                <th className="py-2 px-3 text-right">P. Unitario</th>
                <th className="py-2 px-3 text-right">Subtotal</th>
                <th className="py-2 px-3 text-slate-500">Observaciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
              {MANO_DE_OBRA_ITEMS.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-2 px-3 text-slate-200 font-medium">{item.concepto}</td>
                  <td className="py-2 px-2 text-center text-white font-mono">{item.cant}</td>
                  <td className="py-2 px-3 text-right text-slate-400 font-mono">{formatPrice(item.unitPrice)}</td>
                  <td className="py-2 px-3 text-right font-mono font-bold text-sky-400">{formatPrice(item.subtotal)}</td>
                  <td className="py-2 px-3 text-[10px] text-slate-400 font-mono">{item.obs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex justify-between items-center">
            <span className="text-slate-400">Desgaste herramientas (5% mano de obra):</span>
            <span className="font-bold text-amber-300">{formatPrice(desgasteHerramientasARS)}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex justify-between items-center">
            <span className="text-slate-400">Flete y traslado (3% de materiales):</span>
            <span className="font-bold text-rose-300">{formatPrice(fleteTrasladoARS)}</span>
          </div>
        </div>
      </div>

      {/* PIE CON ACCIÓN DIRECTA DE CONTACTO */}
      <div className="p-6 bg-[#030712] border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-white block">
            ¿Querés contratar este presupuesto o solicitar ajustes?
          </span>
          <span className="text-xs text-slate-400">
            Validez de la oferta: según lista de precios vigente de noviembre 2026. Instalador matriculado ante ERSeP.
          </span>
        </div>

        <a
          href={`https://wa.me/5493518051946?text=${encodeURIComponent(
            `Hola Xidmet Company, me interesa el presupuesto de la Vivienda Unifamiliar de 94 m² ($10.234.359,33 de lista) para coordinar el inicio de la obra.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#10b981] text-[#020617] px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#34d399] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] transition-all flex items-center gap-2 shrink-0"
        >
          <Icon icon="mdi:whatsapp" className="text-lg" />
          Aceptar Presupuesto por WhatsApp
        </a>
      </div>

    </div>
  )
}
