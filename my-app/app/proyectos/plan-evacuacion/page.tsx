'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'
import LanguageSelector, { LanguageProvider, useLanguage } from '@/components/TranslateButton'
import EvacuationMap from '@/components/proyectos/EvacuationMap'
import Footer from '@/components/Footer'

function PlanEvacuacionContent() {
  const { idioma } = useLanguage()
  const isEn = idioma === 'en'

  const technicalBadges = [
    {
      icon: 'mdi:timer-outline',
      label: isEn ? 'Max Evacuation Time' : 'Tiempo Estimado Desalojo',
      value: isEn ? '< 2m 30s (Total Clearance)' : '< 2m 30s (Despeje Total)',
    },
    {
      icon: 'mdi:account-multiple-check-outline',
      label: isEn ? 'Total Sector Capacity' : 'Aforo Máximo Sector',
      value: isEn ? '120 - 150 Occupants' : '120 - 150 Personas',
    },
    {
      icon: 'mdi:stairs-down',
      label: isEn ? 'Evacuation Structure' : 'Metodología',
      value: isEn ? '3-Stage Staggered Protocol' : 'Desalojo Escalonado en 3 Fases',
    },
    {
      icon: 'mdi:arrow-decision-outline',
      label: isEn ? 'Primary Escape Path' : 'Vía de Escape Primaria',
      value: isEn ? 'Central Axis & Exterior Ramp' : 'Eje Central & Rampa Exterior',
    },
    {
      icon: 'mdi:alert-octagon-outline',
      label: isEn ? 'Critical Bottleneck' : 'Punto Crítico Neurálgico',
      value: isEn ? 'Zero-Stopping Zone at Secretariat' : 'Desemboque Frente a Secretaría',
    },
    {
      icon: 'mdi:flag-checkered',
      label: isEn ? 'Safe Assembly Point' : 'Punto de Encuentro',
      value: isEn ? 'Open Exterior Courtyard' : 'Patio Exterior Despejado',
    },
  ]

  const timelineSteps = [
    {
      step: '01',
      title: isEn
        ? 'Step 1: Communications Classroom (11) – Initial Basement Clearance'
        : 'Paso 1: Aula de Comunicaciones (11) – Despeje inicial del subsuelo',
      badge: isEn ? 'Priority 1 • Immediate' : 'Prioridad 1 • Inmediata',
      time: '0:00 - 0:45 min',
      icon: 'mdi:numeric-1-circle',
      color: 'emerald',
      action: isEn
        ? 'Sounding of the emergency siren. Because Classroom 11 is the deepest point in the underground basement, its occupants initiate the immediate staggered evacuation first. Students exit in single file through the side door and march along the central corridor toward the ramp before adjacent classrooms merge into the traffic flow.'
        : 'Activación de la alarma sonora y lumínica. Por ser el aula ubicada en el punto más profundo del subsuelo, sus ocupantes inician la evacuación de forma inmediata y prioritaria. Los alumnos salen en fila india por la puerta lateral y avanzan con paso firme por el pasillo central hacia la rampa, evitando que los cursos posteriores bloqueen su salida.',
      checklist: isEn
        ? [
            'Teacher leads the group in single file',
            'Leave heavy backpacks and personal belongings behind',
            'Check that windows and lateral vents are closed',
            'Advance directly down the central corridor toward the ramp',
          ]
        : [
            'El docente guía encabeza la fila y mantiene el ritmo de marcha',
            'Se dejan mochilas y objetos pesados para agilizar el paso',
            'Verificación visual rápida de aula vacía antes de salir',
            'Avance directo por el pasillo central sin detenerse',
          ],
    },
    {
      step: '02',
      title: isEn
        ? 'Step 2: 5th Grade "B" (12) & PAICOR Dining Hall – Central Axis & Ramp Flow'
        : 'Paso 2: Aula de 5° B (12) y sector PAICOR – Descenso por eje central y rampa',
      badge: isEn ? 'Priority 2 • Staggered' : 'Prioridad 2 • Escalonada',
      time: '0:45 - 1:30 min',
      icon: 'mdi:numeric-2-circle',
      color: 'amber',
      action: isEn
        ? 'As soon as the group from Classroom 11 passes their respective doorways, students from Classroom 12 (5th B), adjacent workshop, and the PAICOR dining hall and kitchen merge into the central corridor. Kitchen staff triggers the emergency gas shutoff. The column descends along the central axis and seamlessly enters the ramp keeping to the right.'
        : 'Inmediatamente después de que el contingente del Aula 11 sobrepasa el frente de sus puertas, los alumnos de 5° B (Aula 12), taller técnico y todo el alumnado y personal del comedor PAICOR se integran ordenadamente a la columna central. El personal de cocina acciona la válvula de corte de gas. El flujo desciende por el eje central y empalma la rampa manteniendo estrictamente la derecha.',
      checklist: isEn
        ? [
            'Synchronized entry into the corridor after Classroom 11 has passed',
            'PAICOR staff activates emergency gas and appliance shutoff valves',
            'Keep to the right lane along the entire corridor length',
            'Continuous brisk walking with zero running or jostling',
          ]
        : [
            'Incorporación sincronizada al pasillo tras el paso del contingente del Aula 11',
            'Accionamiento de válvula de corte rápido de gas y campana en cocina PAICOR',
            'Mantenimiento estricto del carril derecho en todo el trayecto',
            'Caminata enérgica continua: terminantemente prohibido correr o empujar',
          ],
    },
    {
      step: '03',
      title: isEn
        ? 'Step 3: Administration & Secretariat – Final Sweeping & Lock-Out'
        : 'Paso 3: Dirección y Secretaría – Verificación final y evacuación de cierre',
      badge: isEn ? 'Priority 3 • Final Verification' : 'Prioridad 3 • Cierre y Control',
      time: '1:30 - 2:15 min',
      icon: 'mdi:numeric-3-circle',
      color: 'sky',
      action: isEn
        ? 'Administrative and management personnel oversee the final sweep of all basement rooms, restrooms, and kitchen facilities. They carry the emergency attendance logs and visitor records, execute the master power cutoff at the main electrical board, lock external doors, and evacuate as the rear guard toward the safe assembly point.'
        : 'El equipo directivo y personal de secretaría ejecuta el barrido final de verificación en aulas de subsuelo, sanitarios y cocina para garantizar que no quede ningún alumno rezagado. Retiran las planillas de asistencia y libros de actas, ejecutan el corte general de suministro en el tablero eléctrico principal y evacúan como retaguardia de cierre hacia el patio exterior.',
      checklist: isEn
        ? [
            'Inspection sweep of restrooms, storage closets, and secondary rooms',
            'Retrieval of student attendance logs and emergency contact binder',
            'De-energization of the main distribution switchboard',
            'Final egress and headcount verification at the exterior assembly zone',
          ]
        : [
            'Inspección y barrido de baños, depósitos y aulas de subsuelo',
            'Retiro de carpetas de asistencia de alumnos y personal docente',
            'Corte del interruptor termomagnético general en el tablero de distribución',
            'Evacuación de retaguardia y cotejo de presentes en el patio exterior seguro',
          ],
    },
  ]

  const safetyRecommendations = [
    {
      type: 'critical',
      badge: isEn ? 'STRICT REGULATION #1' : 'NORMA CRÍTICA OBLIGATORIA 01',
      title: isEn ? 'Keep to the Right on the Ramp' : 'Mantener la Derecha en la Rampa',
      icon: 'mdi:arrow-right-bold-circle-outline',
      color: 'emerald',
      desc: isEn
        ? 'During the ascent along the curved/slanted ramp toward the outside, all occupants MUST strictly walk in single file on the right side. This maintains an uninterrupted exit flow and keeps the left side clear for incoming emergency responders, firefighters, or first-aid teams.'
        : 'Durante todo el tránsito por la rampa curva e inclinada hacia el exterior, es OBLIGATORIO circular pegado al margen derecho. Esta disposición previene caídas y tropiezos en el desnivel, acelera el caudal de desocupación y deja el carril izquierdo libre para el ingreso táctico de brigadistas, bomberos y rescatistas.',
      rules: [
        isEn ? 'Right side: Continuous ascending evacuation' : 'Carril derecho: Ascenso continuo de evacuación del alumnado',
        isEn ? 'Left side: Clear zone for emergency brigade and firefighters' : 'Carril izquierdo: Vía despejada para socorristas y bomberos',
        isEn ? 'Firm grip on the safety handrail where applicable' : 'Uso continuo del pasamanos perimetral para evitar tropiezos',
      ],
    },
    {
      type: 'warning',
      badge: isEn ? 'STRICT REGULATION #2' : 'NORMA CRÍTICA OBLIGATORIA 02',
      title: isEn
        ? 'Do Not Stop at the Secretariat Bottleneck'
        : 'No Detenerse en el Desemboque Frente a Secretaría',
      icon: 'mdi:alert-octagon',
      color: 'rose',
      desc: isEn
        ? 'The intersection where the central basement corridor empties in front of the Administration & Secretariat office to meet the ramp is the highest-risk choke point. Stopping, waiting for classmates, or lingering here causes instant human bottlenecks and crushing hazards.'
        : 'El área donde confluye el final del pasillo central con el nacimiento de la rampa frente al edificio de Dirección y Secretaría constituye el cuello de botella más vulnerable de toda la infraestructura. Está TERMINANTEMENTE PROHIBIDO frenar, esperar a compañeros o detenerse en este desemboque. El tránsito debe ser continuo hasta el patio exterior.',
      rules: [
        isEn ? 'Zero stopping tolerance in the red hatched bottleneck zone' : 'Tolerancia cero a detenciones en el área achurada roja',
        isEn ? 'Keep moving forward directly onto the ramp without pauses' : 'Paso firme y fluido directamente hacia el carril de la rampa',
        isEn ? 'Gatherings and headcount only take place in the exterior courtyard' : 'Las agrupaciones y recuentos solo se realizan en el patio seguro',
      ],
    },
  ]

  const brigadeRoles = [
    {
      role: isEn ? 'Evacuation General Coordinator' : 'Coordinador General de Emergencia',
      officer: isEn ? 'School Principal / Vice-Principal' : 'Dirección / Vicedirección',
      icon: 'mdi:account-tie-hat',
      tasks: isEn
        ? 'Authorizes the general evacuation order, coordinates with Civil Defense / Firefighters, and receives final clearance reports.'
        : 'Declara la emergencia general, da aviso al 911 / Bomberos / Defensa Civil y recibe el informe del censo de evacuados en el patio.',
    },
    {
      role: isEn ? 'Classroom Evacuation Leaders' : 'Líderes de Desalojo de Aulas',
      officer: isEn ? 'Teachers in charge of Aula 11, 12 and Workshops' : 'Docentes a cargo de Aula 11, 12 y Talleres',
      icon: 'mdi:human-male-board',
      tasks: isEn
        ? 'Direct the classroom group in single file, maintain calm, guide the flow down the central corridor, and conduct attendance check.'
        : 'Organizan a su grupo en fila india, regulan la velocidad de marcha hacia el pasillo, evitan que corran y pasan lista en el punto seguro.',
    },
    {
      role: isEn ? 'PAICOR Sector & Kitchen Brigade' : 'Brigadista de Sector PAICOR y Cocina',
      officer: isEn ? 'Head Kitchen Staff & Hall Assistants' : 'Responsable de Cocina y Auxiliares PAICOR',
      icon: 'mdi:chef-hat',
      tasks: isEn
        ? 'Cuts off industrial gas supply valves, turns off kitchen equipment, and guides dining hall students into the corridor flow.'
        : 'Corta inmediatamente las llaves de paso de gas envasado, desenergiza freidoras/hornos y guía a los comensales hacia el pasillo.',
    },
    {
      role: isEn ? 'Technical Utilities & Sweeping Brigade' : 'Brigadista de Suministros y Barrido Final',
      officer: isEn ? 'Secretariat & Technical Maintenance Staff' : 'Personal de Secretaría y Mantenimiento',
      icon: 'mdi:tools',
      tasks: isEn
        ? 'Disconnects general electrical supply at the main board, performs final sweep of restrooms, and carries emergency first-aid kit.'
        : 'Baja la llave termomagnética general en el tablero, revisa sanitarios y traslada el botiquín de primeros auxilios al exterior.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-[#10b981] selection:text-[#020617]">
      {/* HEADER SUPERIOR FIJO */}
      <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-[#020617]/85 border-b border-[#1e293b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link
              href="/#resultados"
              className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-[#10b981] transition-colors py-1.5 px-3 rounded-full bg-slate-900 border border-slate-800"
            >
              <Icon icon="mdi:arrow-left" className="text-base" />
              <span>{isEn ? 'Back to Projects' : 'Volver a Proyectos'}</span>
            </Link>

            <span className="text-lg font-black tracking-tighter bg-gradient-to-r from-[#10b981] to-[#0ea5e9] bg-clip-text text-transparent uppercase hidden sm:inline">
              XIDMET
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-[11px] font-bold tracking-widest uppercase text-slate-400 font-mono">
            <a href="#mapa" className="hover:text-[#34d399] transition-colors">
              {isEn ? 'Tactical Map' : 'Plano Táctico'}
            </a>
            <a href="#etapas" className="hover:text-[#34d399] transition-colors">
              {isEn ? '3-Step Protocol' : 'Pasos de Evacuación'}
            </a>
            <a href="#seguridad" className="hover:text-[#34d399] transition-colors">
              {isEn ? 'Safety Regulations' : 'Normas Críticas'}
            </a>
            <a href="#brigada" className="hover:text-[#34d399] transition-colors">
              {isEn ? 'Brigade & Roles' : 'Roles de Brigada'}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSelector />
            <a
              href={`https://wa.me/5493518051946?text=${encodeURIComponent(
                'Hola XIDMET Company S.A., me comunico para solicitar asesoramiento sobre el Protocolo y Plan de Evacuación Edilicia.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#10b981] text-[#020617] px-4 py-2 rounded-full text-xs font-black tracking-wider uppercase hover:bg-[#34d399] transition-all flex items-center gap-1.5"
            >
              <Icon icon="mdi:whatsapp" className="text-base" />
              <span className="hidden sm:inline">{isEn ? 'Consult Expert' : 'Consultar'}</span>
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="pt-32 pb-16 px-6 relative overflow-hidden border-b border-white/5">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-[#10b981]/15 to-[#0ea5e9]/15 blur-[140px] rounded-full pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col items-start max-w-4xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10b981]/10 border border-[#10b981]/30 text-[#10b981] text-[11px] font-mono font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
              {isEn
                ? 'Institutional Safety & Evacuation Protocol • CAD Engineered'
                : 'Protocolo de Seguridad Edilicia & Evacuación • Ingeniería de Riesgo'}
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              {isEn ? 'Evacuation Protocol:' : 'Protocolo de Evacuación:'}{' '}
              <span className="bg-gradient-to-r from-[#10b981] via-[#34d399] to-[#0ea5e9] bg-clip-text text-transparent">
                {isEn ? 'Basement, PAICOR & Administration' : 'Sector Subsuelo, PAICOR y Administración'}
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-xl leading-relaxed">
              {isEn
                ? 'Safe, orderly, and staggered evacuation protocol designed to safeguard students, faculty, and administrative staff. Eliminates structural bottlenecks via directional traffic flow, prioritized phase clearance, and zero-stalling regulation at the exterior ramp.'
                : 'Objetivo de desalojo seguro, ordenado y escalonado para preservar la integridad física de alumnos, docentes y personal institucional, mitigando cuellos de botella mediante control de flujos unidireccionales, orden de salida priorizado y despeje continuo por rampa hacia el exterior seguro.'}
            </p>
          </div>

          {/* MATRIZ DE PARÁMETROS TÉCNICOS */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {technicalBadges.map((badge, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.07 }}
                className="p-4 rounded-2xl bg-[#0f172a]/70 border border-slate-800 backdrop-blur-sm"
              >
                <div className="w-8 h-8 rounded-lg bg-[#10b981]/10 text-[#10b981] flex items-center justify-center mb-3">
                  <Icon icon={badge.icon} className="text-xl" />
                </div>
                <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">
                  {badge.label}
                </div>
                <div className="text-xs font-bold text-white leading-snug">{badge.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN 1: MAPA INTERACTIVO / ESQUEMA VISUAL */}
      <section id="mapa" className="py-20 px-6 border-b border-white/5 bg-[#030712]/50">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <span className="text-[#10b981] text-xs font-bold font-mono tracking-[0.3em] uppercase block mb-2">
                {isEn ? 'INTERACTIVE SCHEMATIC' : 'ESQUEMA TÉCNICO INTERACTIVO'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {isEn ? 'Tactical Evacuation Floor Blueprint' : 'Representación Vectorial del Plano de Evacuación'}
              </h2>
              <p className="text-slate-400 text-sm sm:text-base mt-2">
                {isEn
                  ? 'Interactive layout recreating the 3 upper basement blocks, extended central corridor (PAICOR dining sector), standalone Administration/Secretariat block, and lower slanted exit ramp.'
                  : 'Recreación digital fiel del plano de planta arquitectónico: los 3 bloques superiores de subsuelo, pasillo central extendido al sector PAICOR, bloque aislado de Administración y la rampa exterior de desocupación.'}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-800">
              <Icon icon="mdi:gesture-tap" className="text-emerald-400 text-lg" />
              <span>{isEn ? 'Click any zone for tactical procedures' : 'Interactuá con los sectores para ver directivas'}</span>
            </div>
          </div>

          {/* Componente del Mapa SVG Interactivo */}
          <EvacuationMap />
        </div>
      </section>

      {/* SECCIÓN 2: LÍNEA DE TIEMPO PASO A PASO (3 TARJETAS) */}
      <section id="etapas" className="py-20 px-6 border-b border-white/5 bg-[#020617]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[#10b981] text-xs font-bold font-mono tracking-[0.3em] uppercase block mb-2">
              {isEn ? 'CHRONOLOGICAL TIMELINE' : 'SECUENCIA OPERATIVA TEMPORAL'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {isEn ? 'Step-by-Step Evacuation Protocol (3 Phases)' : 'Línea de Tiempo Paso a Paso (3 Fases)'}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              {isEn
                ? 'Staggered schedule designed to prevent hallway gridlock and ensure complete structural evacuation in under 2 minutes and 30 seconds.'
                : 'Cronograma escalonado meticulosamente planificado para evitar colapsos en el pasillo central y lograr el desalojo completo en menos de 150 segundos.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
            {timelineSteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.5 }}
                className={`p-7 rounded-3xl bg-[#0f172a]/60 border flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                  step.color === 'emerald'
                    ? 'border-emerald-500/30 hover:border-emerald-500/70 shadow-lg shadow-emerald-500/5'
                    : step.color === 'amber'
                    ? 'border-amber-500/30 hover:border-amber-500/70 shadow-lg shadow-amber-500/5'
                    : 'border-sky-500/30 hover:border-sky-500/70 shadow-lg shadow-sky-500/5'
                }`}
              >
                {/* Fondo sutil con número gigante */}
                <div className="absolute top-2 right-4 text-7xl font-black text-white/5 pointer-events-none font-mono">
                  {step.step}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className={`text-[10px] font-mono font-black uppercase px-3 py-1 rounded-full ${
                        step.color === 'emerald'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : step.color === 'amber'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                      }`}
                    >
                      {step.badge}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400 flex items-center gap-1">
                      <Icon icon="mdi:clock-fast" className="text-sm" />
                      {step.time}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-4 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {step.action}
                  </p>
                </div>

                {/* Lista de Acciones Críticas */}
                <div className="pt-5 border-t border-slate-800">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-3">
                    {isEn ? 'Mandatory Procedures:' : 'Protocolo Obligatorio:'}
                  </span>
                  <ul className="space-y-2">
                    {step.checklist.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <Icon
                          icon="mdi:check-circle"
                          className={`text-base flex-shrink-0 mt-0.5 ${
                            step.color === 'emerald'
                              ? 'text-emerald-400'
                              : step.color === 'amber'
                              ? 'text-amber-400'
                              : 'text-sky-400'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN 3: RECOMENDACIONES DE SEGURIDAD (DESTACADOS VISUALES) */}
      <section id="seguridad" className="py-20 px-6 border-b border-white/5 bg-[#030712]/60">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-3xl">
            <span className="text-[#10b981] text-xs font-bold font-mono tracking-[0.3em] uppercase block mb-2">
              {isEn ? 'CRITICAL SAFETY REGULATIONS' : 'REGLAS CRÍTICAS DE SEGURIDAD VITAL'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {isEn ? 'Core Physical Safety Recommendations' : 'Recomendaciones de Seguridad Inquebrantables'}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              {isEn
                ? 'High-priority physical safety mandates focusing on ramp movement discipline and bottleneck prevention.'
                : 'Directivas estrictas de comportamiento en la infraestructura para impedir accidentes por aplastamiento o tropiezos durante la evacuación.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {safetyRecommendations.map((rec, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className={`p-8 rounded-3xl border relative overflow-hidden flex flex-col justify-between ${
                  rec.color === 'emerald'
                    ? 'bg-gradient-to-br from-emerald-950/40 via-[#0a1824]/60 to-[#020617] border-emerald-500/40 shadow-xl shadow-emerald-500/10'
                    : 'bg-gradient-to-br from-rose-950/40 via-[#180a0f]/60 to-[#020617] border-rose-500/40 shadow-xl shadow-rose-500/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`text-[10px] font-mono font-black uppercase px-3 py-1 rounded-full ${
                        rec.color === 'emerald'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      }`}
                    >
                      {rec.badge}
                    </span>
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        rec.color === 'emerald'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      <Icon icon={rec.icon} className="text-2xl" />
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-white mb-4 tracking-tight">
                    {rec.title}
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                    {rec.desc}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block mb-1">
                    {isEn ? 'Key Action Directives:' : 'Directivas Clave de Cumplimiento:'}
                  </span>
                  {rec.rules.map((rule, rIdx) => (
                    <div key={rIdx} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-200">
                      <Icon
                        icon={rec.color === 'emerald' ? 'mdi:check-bold' : 'mdi:close-octagon'}
                        className={`text-base flex-shrink-0 ${
                          rec.color === 'emerald' ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      />
                      <span>{rule}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* BANNER COMPLEMENTARIO DE SEGURIDAD EN SIMULACROS */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/70 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#0ea5e9]/10 border border-[#0ea5e9]/30 text-[#0ea5e9] flex items-center justify-center flex-shrink-0">
                <Icon icon="mdi:shield-alert" className="text-3xl" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-1">
                  {isEn ? 'Scheduled Drills & Periodic Training' : 'Simulacros Programados & Entrenamiento Continuo'}
                </h4>
                <p className="text-slate-400 text-xs sm:text-sm">
                  {isEn
                    ? 'Law 19.587 (Hygiene & Safety) mandates at least two unannounced evacuation drills per school semester to internalize automatic reaction times.'
                    : 'La Ley 19.587 de Higiene y Seguridad exige al menos dos simulacros de evacuación por ciclo lectivo para afianzar los reflejos y el reconocimiento inmediato de las rutas de escape.'}
                </p>
              </div>
            </div>

            <div className="flex-shrink-0">
              <a
                href="#mapa"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider transition-colors border border-slate-700"
              >
                <Icon icon="mdi:map-marker-path" className="text-base text-emerald-400" />
                <span>{isEn ? 'Review Blueprint' : 'Revisar Mapa'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 4: ROLES Y ESTRUCTURA DE BRIGADAS */}
      <section id="brigada" className="py-20 px-6 border-b border-white/5 bg-[#020617]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[#10b981] text-xs font-bold font-mono tracking-[0.3em] uppercase block mb-2">
              {isEn ? 'ORGANIZATIONAL BRIGADE' : 'CADENA DE MANDO & RESPONSABILIDADES'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {isEn ? 'Institutional Evacuation Brigade Roles' : 'Estructura y Roles de la Brigada de Emergencia'}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              {isEn
                ? 'Designated functions and chain of command ensuring synchronized coordination from alert activation to assembly verification.'
                : 'Asignación rigurosa de funciones operativas para garantizar un mando coordinado desde el primer segundo de aviso de emergencia.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {brigadeRoles.map((brigade, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0f172a]/70 border border-slate-800 hover:border-[#10b981]/40 transition-colors flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#10b981]/10 border border-[#10b981]/20 text-[#10b981] flex items-center justify-center mb-4">
                    <Icon icon={brigade.icon} className="text-2xl" />
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0ea5e9] block mb-1">
                    {brigade.officer}
                  </span>
                  <h3 className="text-base font-bold text-white mb-2 leading-snug">
                    {brigade.role}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {brigade.tasks}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  )
}

export default function PlanEvacuacionPage() {
  return (
    <LanguageProvider>
      <PlanEvacuacionContent />
    </LanguageProvider>
  )
}
