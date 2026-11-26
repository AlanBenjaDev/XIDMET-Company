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
      icon: 'mdi:stairs-down',
      label: isEn ? 'Evacuation Structure' : 'Metodología',
      value: isEn ? '3-Stage Staggered Protocol' : 'Desalojo Escalonado en 3 Fases',
    },
    {
      icon: 'mdi:routes',
      label: isEn ? 'Primary Escape Path' : 'Vía de Escape Primaria',
      value: isEn
        ? 'Corridor to the ramp and onwards to the assembly point'
        : 'Pasillo hacia la rampa y luego seguir hacia el punto de reunión',
    },
    {
      icon: 'mdi:flag-checkered',
      label: isEn ? 'Safe Assembly Point' : 'Punto de Encuentro',
      value: isEn
        ? 'Physical Education Sports Field (Outside the school)'
        : 'Playón de Educación Física (Afueras del colegio)',
    },
    {
      icon: 'mdi:alert-octagon-outline',
      label: isEn ? 'Critical Bottleneck' : 'Punto Crítico Neurálgico',
      value: isEn ? 'Zero-Stopping Zone at Secretariat' : 'Desemboque Frente a Secretaría (No Detenerse)',
    },
    {
      icon: 'mdi:floor-plan',
      label: isEn ? 'Basement Classrooms' : 'Aulas en Subsuelo',
      value: isEn
        ? 'Comunicaciones & 5to C (Facing each other)'
        : 'Comunicaciones y 5to C (Una al frente de la otra)',
    },
    {
      icon: 'mdi:home-floor-2',
      label: isEn ? 'Upper Floor Level' : 'Nivel Superior',
      value: isEn
        ? 'Direction & Secretariat (Located Upstairs)'
        : 'Dirección y Secretaría (Ubicada Arriba)',
    },
  ]

  const timelineSteps = [
    {
      step: '01',
      title: isEn
        ? 'Step 1: Communications Classroom – Initial Basement Clearance'
        : 'Paso 1: Aula de Comunicaciones – Despeje inicial del subsuelo',
      badge: isEn ? 'Priority 1 • Immediate' : 'Prioridad 1 • Inmediata',
      icon: 'mdi:numeric-1-circle',
      color: 'emerald',
      action: isEn
        ? 'Sounding of the emergency alert. Communications Classroom, located in the basement directly facing 5th C, initiates the staggered clearance first. Joaquin Ferreyra and Maximo Ceballos evacuated the Communications Classroom in an orderly single file into the central corridor towards the ramp.'
        : 'Activación de la alarma de emergencia. El Aula de Comunicaciones, situada en el subsuelo exactamente al frente de 5to C, inicia el desalojo inicial prioritario. Joaquin Ferreyra y Maximo Ceballos evacuaron el Aula de Comunicaciones en fila india por el pasillo central rumbo a la rampa antes de que se incorporen los demás cursos.',
      checklist: isEn
        ? [
            'Joaquin Ferreyra and Maximo Ceballos led and evacuated Communications Classroom',
            'March in single file through the central basement corridor',
            'Direct access to the ascending ramp',
            'Maintain continuous pace without stopping at intersections',
          ]
        : [
            'Joaquin Ferreyra y Maximo Ceballos evacuaron el Aula de Comunicaciones',
            'Marcha en fila india por el eje central del subsuelo',
            'Paso directo rumbo a la rampa de ascenso',
            'Continuar la marcha sin detenerse en los cruces',
          ],
    },
    {
      step: '02',
      title: isEn
        ? 'Step 2: 5th Grade "C", Laboratory & Cleaning Staff – Central Corridor & Ramp'
        : 'Paso 2: Aula de 5to C, Laboratorio y Limpieza – Descenso y rampa',
      badge: isEn ? 'Priority 2 • Staggered' : 'Prioridad 2 • Escalonada',
      icon: 'mdi:numeric-2-circle',
      color: 'amber',
      action: isEn
        ? 'Following Communications along the hallway, Federico Sanchez and Alan Andrada evacuated the 5th Grade C classroom (facing Communications in the basement). In the adjacent Laboratory there was nobody inside because the 7th grade students were conducting the evacuation drill. Concurrently, Mia Rodriguez evacuated the cleaning staff from service facilities and restrooms, joining the ascending flow along the right lane of the ramp.'
        : 'Tras el paso de Comunicaciones por el pasillo, Federico Sanchez y Alan Andrada evacuaron el Aula de 5to C (ubicada en subsuelo al frente de Comunicaciones). En el Laboratorio contiguo no había nadie porque los alumnos de 7mo año éramos quienes estábamos realizando el simulacro de evacuación. Al mismo tiempo, Mia Rodriguez evacuó a las de Limpieza en dependencias y baños de subsuelo, marchando en columna continua por la derecha hacia la rampa.',
      checklist: isEn
        ? [
            'Federico Sanchez and Alan Andrada evacuated the 5th Grade classroom',
            'Laboratory was unoccupied as 7th grade students were leading the drill',
            'Mia Rodriguez evacuated all cleaning and auxiliary staff from the basement',
            'Ascent along the right side of the ramp: the ramp turns and continues climbing',
          ]
        : [
            'Federico Sanchez y Alan Andrada evacuaron el Aula de 5to',
            'En el Laboratorio no había nadie: los de 7mo hacíamos el simulacro',
            'Mia Rodriguez evacuó a las de Limpieza y personal auxiliar',
            'Ascenso pegado al margen derecho de la rampa (que dobla y sigue subiendo)',
          ],
    },
    {
      step: '03',
      title: isEn
        ? 'Step 3: Administration & Secretariat (Upstairs) – Clearance & Final Sweep'
        : 'Paso 3: Dirección y Secretaría (Arriba) – Verificación y cierre',
      badge: isEn ? 'Priority 3 • Final Verification' : 'Prioridad 3 • Cierre y Control',
      icon: 'mdi:numeric-3-circle',
      color: 'sky',
      action: isEn
        ? 'Direction and Secretariat are located upstairs, directly in front of where the ramp rises. Ignacio Gonzales controlled that nobody remained in the basement corridor to evacuate Direction and Secretariat. Once verified that the basement and offices were empty, all members retreated safely towards the assembly point.'
        : 'Dirección y Secretaría se encuentran arriba, al frente del desemboco de la rampa. Ignacio Gonzales controló minuciosamente que no quede nadie en el pasillo del subsuelo para proceder a evacuar a los de Dirección y Secretaría. Una vez corroborado el desalojo total, se avanzó en bloque hacia el punto de reunión exterior.',
      checklist: isEn
        ? [
            'Ignacio Gonzales checked the entire basement corridor was completely empty',
            'Evacuation of Direction and Secretariat upstairs authorized and executed',
            'Final safety sweep and main power/gas cutoff',
            'Group march towards the Physical Education Sports Field outside the school',
          ]
        : [
            'Ignacio Gonzales controló que no quede nadie en el pasillo del subsuelo',
            'Evacuación autorizada y realizada para el personal de Dirección y Secretaría (arriba)',
            'Cierre de dependencias y corte preventivo de suministros',
            'Traslado unificado hasta el Playón de Educación Física en las afueras del colegio',
          ],
    },
  ]

  const safetyRecommendations = [
    {
      type: 'critical',
      badge: isEn ? 'STRICT REGULATION #1' : 'NORMA CRÍTICA OBLIGATORIA 01',
      title: isEn
        ? 'Keep to the Right on the Ramp (The Ramp Turns and Keeps Climbing)'
        : 'Mantener la Derecha en la Rampa (Dobla y Continúa Subiendo)',
      icon: 'mdi:arrow-right-bold-circle-outline',
      color: 'emerald',
      desc: isEn
        ? 'The ramp connects the basement to the upper level in front of Secretariat, turns in a switchback, and keeps climbing toward the outside. All occupants MUST stay strictly on the right side. This ensures continuous upward flow and leaves the left side clear for brigade members and rescuers.'
        : 'La rampa salva el desnivel desde el subsuelo hasta la planta alta frente a Secretaría, dobla y continúa subiendo hacia las afueras del colegio. Es OBLIGATORIO circular siempre por el carril derecho. Esta disposición permite una marcha continua y fluida, dejando la mano izquierda libre para socorristas y brigadistas.',
      rules: [
        isEn
          ? 'Right lane: Continuous ascending evacuation flow'
          : 'Carril derecho: Ascenso continuo del alumnado y personal',
        isEn
          ? 'The ramp bends at the corner and continues rising toward the exterior'
          : 'La rampa dobla en la curva y continúa subiendo hacia la salida exterior',
        isEn
          ? 'Head directly toward the Physical Education Sports Field outside'
          : 'Continuar la marcha directa hacia el Playón de Educación Física (afueras del colegio)',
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
        ? 'The area where the central basement corridor meets the foot of the ramp right in front of Direction and Secretariat (located upstairs) is a critical choke point. Stopping, waiting for classmates, or creating groups here causes severe bottlenecking and crush hazards. Keep walking forward smoothly.'
        : 'El área donde confluye el final del pasillo del subsuelo con el inicio de la rampa frente al edificio de Dirección y Secretaría (ubicada arriba) es un cuello de botella crítico. Queda TERMINANTEMENTE PROHIBIDO frenarse, esperar a compañeros o congregarse en este desemboque. El tránsito debe ser continuo hasta el playón exterior.',
      rules: [
        isEn ? 'Zero stopping tolerance in the red hatched bottleneck zone' : 'Tolerancia cero a detenciones en el área achurada de Secretaría',
        isEn ? 'Keep moving forward directly onto the ramp without pauses' : 'Paso firme y fluido directamente hacia el carril ascendente de la rampa',
        isEn
          ? 'Regrouping and attendance checks only occur at the Physical Education Sports Field'
          : 'El recuento y reagrupamiento se efectúa únicamente en el Playón de Educación Física',
      ],
    },
  ]

  const brigadeRoles = [
    {
      officers: 'Federico Sanchez y Alan Andrada',
      role: isEn ? 'Evacuated 5th Grade Classroom' : 'Evacuaron Aula 5to (5to C)',
      icon: 'mdi:account-group',
      level: isEn ? 'Basement Level • In front of Communications' : 'Nivel Subsuelo • Al frente de Comunicaciones',
      tasks: isEn
        ? 'Coordinated and led the evacuation of 5th Grade students from the basement, ensuring disciplined single-file movement into the central corridor towards the ramp.'
        : 'Evacuaron a los alumnos del Aula de 5to en el subsuelo (ubicada al frente del Aula de Comunicaciones), coordinando la fila india hacia el eje del pasillo central rumbo a la rampa.',
    },
    {
      officers: 'Joaquin Ferreyra y Maximo Ceballos',
      role: isEn ? 'Evacuated Communications Classroom' : 'Evacuaron Aula de Comunicaciones',
      icon: 'mdi:broadcast',
      level: isEn ? 'Basement Level • In front of 5th C' : 'Nivel Subsuelo • Al frente de 5to C',
      tasks: isEn
        ? 'Initiated the immediate staggered clearance of Communications Classroom in the basement, guiding students orderly down the central axis.'
        : 'Iniciaron el desalojo de prioridad del Aula de Comunicaciones en el subsuelo, guiando la salida rápida y ordenada de los alumnos hacia el pasillo central.',
    },
    {
      officers: 'Mia Rodriguez',
      role: isEn ? 'Evacuated Cleaning Staff' : 'Evacuó a las de Limpieza',
      icon: 'mdi:broom',
      level: isEn ? 'Basement & Service Areas' : 'Sector Servicios & Sanitarios de Subsuelo',
      tasks: isEn
        ? 'Swept and verified all cleaning and service areas, ensuring all auxiliary cleaning personnel safely evacuated towards the central exit path.'
        : 'Evacuó al personal de limpieza y maestranza en dependencias, baños y áreas de servicio en subsuelo, corroborando que ninguna trabajadora quedara en sectores auxiliares.',
    },
    {
      officers: 'Ignacio Gonzales',
      role: isEn
        ? 'Basement Hallway Control & Direction/Secretariat Evacuation'
        : 'Controló Pasillo de Subsuelo y Desalojo de Dirección y Secretaría',
      icon: 'mdi:shield-check',
      level: isEn ? 'Hallway Sweep & Direction Upstairs' : 'Control Eje Central & Dirección (Ubicada Arriba)',
      tasks: isEn
        ? 'Monitored and verified that no one remained in the basement corridor in order to authorize and execute the evacuation of Direction and Secretariat (located upstairs).'
        : 'Controló minuciosamente que no quede nadie en el pasillo del subsuelo para proceder a evacuar a los integrantes de Dirección y Secretaría (ubicados arriba).',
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
              {isEn ? 'Brigade & Roles' : 'Roles de Evacuación'}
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
                {isEn ? 'Basement, Laboratory & Administration' : 'Sector Subsuelo, Laboratorio y Administración'}
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-xl leading-relaxed">
              {isEn
                ? 'Safe, orderly, and staggered evacuation protocol. The primary escape route is the central hallway toward the ramp, and then continuing along the ramp as it turns and keeps climbing toward the safe assembly point at the Physical Education Sports Field located outside the school. Discharges the basement classrooms (Communications and 5th C facing each other), the Laboratory (unoccupied because 7th grade students conducted the drill), and Direction and Secretariat (located upstairs).'
                : 'Protocolo de desalojo seguro, ordenado y escalonado. La vía de escape primaria es el pasillo hacia la rampa y luego seguir hacia el punto de reunión que es el playón de educación física ubicado a las afueras del colegio, garantizando la desocupación fluida de las aulas de subsuelo (Comunicaciones y 5to C frente a frente), el Laboratorio (donde no había nadie porque los alumnos de 7mo año estábamos a cargo del simulacro) y el sector de Dirección y Secretaría (ubicada arriba).'}
            </p>
          </div>

          {/* MATRIZ DE PARÁMETROS TÉCNICOS (SIN TIEMPO Y SIN AFORO) */}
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
                {isEn ? 'INTERACTIVE SCHEMATIC' : 'ESQUEMA TÉCNICO VECTORIAL'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {isEn ? 'Tactical Evacuation Floor Blueprint' : 'Representación Vectorial del Plano de Evacuación'}
              </h2>
              <p className="text-slate-400 text-sm sm:text-base mt-2">
                {isEn
                  ? 'Accurate layout: Communications and 5th C facing each other in the basement, Laboratory (unoccupied by 7th grade coordinators), Direction and Secretariat located upstairs, and the ramp that turns and continues ascending toward the exterior sports field.'
                  : 'Recreación digital fiel del plano: Aula de Comunicaciones y Aula de 5to C en el subsuelo (frente a frente), Laboratorio (sin alumnos dentro por el simulacro de 7mo), Dirección y Secretaría arriba frente a la rampa, y la rampa que dobla y sigue subiendo hacia el playón exterior.'}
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
                ? 'Synchronized sequence: Communications clears the basement first, 5th C, Laboratory and cleaning staff merge along the ramp, and Direction/Secretariat upstairs completes the final clearance.'
                : 'Secuencia operativa coordinada: Comunicaciones despeja primero el subsuelo, 5to C, Laboratorio y limpieza se incorporan a la rampa, y Dirección y Secretaría (arriba) efectúa el cierre definitivo.'}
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
                  </div>

                  <h3 className="text-xl font-bold text-white mb-4 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {step.action}
                  </p>
                </div>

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
                ? 'High-priority physical safety mandates: keeping the right side on the climbing ramp (which bends and continues upward) and zero tolerance for stopping at the Secretariat bottleneck.'
                : 'Directivas estrictas: circular siempre por la derecha en la rampa que dobla y sigue subiendo, y prohibición total de detenciones frente a Secretaría.'}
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
        </div>
      </section>

      {/* SECCIÓN 4: ROLES EXACTOS DE LA BRIGADA DE EVACUACIÓN */}
      <section id="brigada" className="py-20 px-6 border-b border-white/5 bg-[#020617]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[#10b981] text-xs font-bold font-mono tracking-[0.3em] uppercase block mb-2">
              {isEn ? 'DESIGNATED EVACUATION ROLES' : 'ROLES DESIGNADOS DE EVACUACIÓN'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {isEn ? 'Evacuation Team Members & Specific Duties' : 'Integrantes y Roles de la Brigada de Evacuación'}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              {isEn
                ? 'Assigned operational responsibilities executed during the protocol.'
                : 'Funciones operativas desempeñadas por cada integrante durante el procedimiento de evacuación.'}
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
                    {brigade.level}
                  </span>
                  <h3 className="text-lg font-black text-white mb-1 leading-snug">
                    {brigade.officers}
                  </h3>
                  <div className="text-xs font-bold text-emerald-400 font-mono mb-3">
                    {brigade.role}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {brigade.tasks}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* TARJETA DESTACADA DE CONCLUSIÓN Y TRASLADO AL PUNTO DE REUNIÓN */}
          <div className="p-7 sm:p-9 rounded-3xl bg-gradient-to-r from-emerald-950/60 via-[#0a1b2a] to-slate-900 border border-emerald-500/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center flex-shrink-0 shadow-lg shadow-emerald-500/10">
                <Icon icon="mdi:flag-checkered" className="text-4xl" />
              </div>
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-mono font-black uppercase">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {isEn ? 'FINAL VERIFICATION & ASSEMBLY' : 'VERIFICACIÓN FINAL Y REPLIEGUE'}
                </div>
                <h4 className="text-xl sm:text-2xl font-black text-white">
                  {isEn
                    ? 'Arrival at the Assembly Point: Physical Education Sports Field'
                    : 'Traslado Unificado al Punto de Reunión'}
                </h4>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
                  {isEn
                    ? '"Once all of that was completed and verified that no one remained in the building, we proceeded directly to the Assembly Point at the Physical Education Sports Field, located outside the school."'
                    : '"Una vez hecho todo eso y corroborado que no quede nadie, fuimos hasta el Punto de Reunión que es el Playón de Educación Física, ubicado a las afueras del colegio."'}
                </p>
              </div>
            </div>

            <div className="flex-shrink-0">
              <a
                href="#mapa"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20"
              >
                <Icon icon="mdi:map-marker-radius" className="text-lg" />
                <span>{isEn ? 'View Route on Map' : 'Ver Ruta en el Plano'}</span>
              </a>
            </div>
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
