import React, { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  TrendingUp,
  DollarSign,
  Clock,
  Target,
  ShieldCheck,
  Search,
  Filter,
  Sparkles,
  Sliders,
  CheckCircle2,
  Briefcase,
  Mail,
  X,
  Award,
  Truck,
  Lock,
  UserCheck,
  Copy,
  Check,
} from 'lucide-react';

// ============================================================================
// DEFINICIÓN DE TIPOS E INTERFACES ESTRICTAS (TypeScript strict: true)
// ============================================================================

export type RamaIFELSE = 'Rama A' | 'Rama B' | 'Rama C';

export type ObjecionID = 'OBJ-01' | 'OBJ-02' | 'OBJ-03' | 'OBJ-04' | 'OBJ-05';

export type EscenarioProyeccion = 'conservador' | 'base' | 'acelerado';

export type RamaFiltro = 'TODOS' | RamaIFELSE;

export type TabActiva = 'pipeline' | 'proyeccion' | 'gobernanza';

export interface ProspectoCRM {
  id: string;
  empresa: string;
  sector: string;
  contacto: string;
  cargo: string;
  email: string;
  productos: string;
  valorUSD: number;
  ramaIFELSE: RamaIFELSE;
  objecionId: ObjecionID;
  objecionNombre: string;
  estadoCRM: string;
  dolorPrincipal: string;
  tcoDiario: string;
  argumentoTaranis: string;
  borradorCorreoHITL: string;
}

export interface ObjecionB2B {
  id: ObjecionID;
  tituloCorto: string;
  titulo: string;
  leadsCount: number;
  valorTotalUSD: number;
  color: string;
  descripcionCorta: string;
  argumentoConsultivo: string;
  evidenciaOficial: string[];
  promptCopiloto: string;
}

export interface ConfiguracionEscenario {
  key: EscenarioProyeccion;
  label: string;
  liftConversion: number;
  factorCierre: number;
  multiplicadorTrimestral: number;
}

export interface DatoProyeccionTrimestral {
  trimestre: string;
  ingresosB2B_AsIs: number;
  ingresosB2B_IA: number;
  cargaCRM_AsIs: number;
  cargaCRM_IA: number;
}

export interface MixProductoB2B {
  name: string;
  share: number;
  valorUSD: number;
  color: string;
}

export interface DistribucionRama {
  ramaKey: RamaIFELSE;
  nombre: string;
  valorUSD: number;
  cuentas: number;
  color: string;
}

// ============================================================================
// DATASET OFICIAL AUDITADO — TARANIS BLACK (20 CUENTAS CRM = USD 4,693,680)
// ============================================================================

const PROSPECTS_DATA: ProspectoCRM[] = [
  {
    id: '#1042',
    empresa: 'FinCloud Tecnologia',
    sector: 'Fintech',
    contacto: 'Mariana Souza',
    cargo: 'Directora de Operaciones',
    email: 'mariana.souza@fincloud.com.br',
    productos:
      '40x ErgoPro Specialist + 24x SmartDesk Studio + 1x Silence Solo',
    valorUSD: 199200,
    ramaIFELSE: 'Rama B',
    objecionId: 'OBJ-04',
    objecionNombre: 'Plazo de Entrega',
    estadoCRM: 'Negociación Travada',
    dolorPrincipal:
      'Expansión urgente de sede en 10 días; quejas de lumbalgia y falta de salas privadas para llamadas.',
    tcoDiario: '$1.75 / día',
    argumentoTaranis:
      'Activar stock regulador de pronta entrega en CD Santa Catarina (despacho escalonado en 7 días hábiles) con flete CIF gratuito (>USD 35,000) e informes NR-17.',
    borradorCorreoHITL:
      'Hola, Mariana:\n\nPara acompañar la expansión de FinCloud sin frenar su operación, reservamos stock regulador en nuestro CD de Santa Catarina para despachar el lote prioritario en 7 días hábiles con flete CIF gratuito (>USD 35,000) y los 64 informes ergonómicos NR-17 incluidos [VALIDAR DISPONIBILIDAD CD POR EJECUTIVO].\n\n¿Revisamos hoy en 10 minutos el cronograma de entrega escalonada?',
  },
  {
    id: '#1043',
    empresa: 'LogiMax Transportes',
    sector: 'Logística',
    contacto: 'Carlos Eduardo Prado',
    cargo: 'Gerente de Compras',
    email: 'c.prado@logimax.com.br',
    productos: '12x ErgoPro Core + 12x SmartDesk Studio',
    valorUSD: 65880,
    ramaIFELSE: 'Rama C',
    objecionId: 'OBJ-01',
    objecionNombre: 'Precio',
    estadoCRM: 'Esperando contorno',
    dolorPrincipal:
      'Alto turnover en centro de monitoreo 24/7 por fatiga tras turnos de 10 horas; exige 25% de descuento.',
    tcoDiario: '$1.52 / día',
    argumentoTaranis:
      'Bloquear descuento fuera de política; demostrar TCO a 5 años (<USD 1.90/día vs. sillas genéricas de 14 meses), Laudo NR-17/ABERGO y facturación 30/60/90 días.',
    borradorCorreoHITL:
      'Hola, Carlos Eduardo:\n\nMás allá del precio inicial, en operaciones 24/7 una silla genérica se reemplaza cada 14 meses. Con nuestra garantía estructural de 5 años y certificación NR-17/ABERGO, la inversión en LogiMax equivale a USD 1.52/día por operador, habilitando además pago a 30/60/90 días [VALIDAR CRÉDITO CON FINANZAS].\n\n¿Te comparto el comparativo TCO a 5 años?',
  },
  {
    id: '#1044',
    empresa: 'Studio Alfa Arquitetura',
    sector: 'Arquitectura',
    contacto: 'Beatriz Mendes',
    cargo: 'Socia Directora',
    email: 'beatriz@studioalfa.arq.br',
    productos:
      '85x ErgoPro Executive + 45x SmartDesk Pro Dual + 4x Silence Quad',
    valorUSD: 635500,
    ramaIFELSE: 'Rama B',
    objecionId: 'OBJ-05',
    objecionNombre: 'Duda de Customización',
    estadoCRM: 'En Nutrición Ejecutiva',
    dolorPrincipal:
      'Cliente corporativo exige integración estética exacta, certificación sostenible ESG y bloques 3D para Revit.',
    tcoDiario: '$2.35 / día',
    argumentoTaranis:
      'Entregar biblioteca 3D/BIM (Revit/SketchUp) gratuita, muestras físicas en 48h, tableros FSC certificados y personalización sin costo (>30 puestos).',
    borradorCorreoHITL:
      'Hola, Beatriz:\n\nNuestro Núcleo de Ingeniería ya preparó la biblioteca 3D/BIM (Revit) de ErgoPro, SmartDesk y Silence Quad. Al superar las 30 posiciones, incluimos sin costo la personalización en tejidos mesh y acabados FSC certificados, más envío de muestras físicas en 48h [VALIDAR PALETA CON INGENIERÍA].\n\n¿A qué dirección enviamos el kit de muestras?',
  },
  {
    id: '#1045',
    empresa: 'Vanguarda Softwares',
    sector: 'Tecnología / SaaS',
    contacto: 'Felipe Antunes',
    cargo: 'VP de Gente & Gestión',
    email: 'felipe.antunes@vanguardasoft.io',
    productos: '110x SmartDesk Pro Dual 160 + 110x ErgoPro Specialist',
    valorUSD: 801900,
    ramaIFELSE: 'Rama A',
    objecionId: 'OBJ-02',
    objecionNombre: 'Presupuesto Congelado',
    estadoCRM: 'Negociación Travada',
    dolorPrincipal:
      'CFO congeló CAPEX hasta el próximo trimestre, pero sufren rotación de desarrolladores senior y bajas por LER.',
    tcoDiario: '$2.40 / día',
    argumentoTaranis:
      'Estructurar facturación corporativa extendida a 30/60/90 días vía boleto bancario sin descapitalizar caja actual + 220 informes ergonómicos NR-17.',
    borradorCorreoHITL:
      'Hola, Felipe:\n\nEntiendo la pausa de CAPEX de su CFO. Para que Gente & Gestión frene la rotación senior este trimestre, podemos activar las 110 SmartDesk Pro Dual (<43 dB) + 110 ErgoPro mediante facturación corporativa a 30/60/90 días [VALIDAR CONDICIÓN DE CRÉDITO CON FINANZAS], incluyendo personalización gratuita y 220 laudos NR-17.\n\n¿Revisamos mañana en 10 minutos este esquema financiero?',
  },
  {
    id: '#1046',
    empresa: 'BioSaúde Diagnósticos',
    sector: 'Salud / Laboratorios',
    contacto: 'Dr. Roberto Almeida',
    cargo: 'Director Administrativo',
    email: 'r.almeida@biosaúde.com.br',
    productos:
      '45x ErgoPro Specialist + 15x SmartDesk Compact + 2x Silence Duo',
    valorUSD: 189450,
    ramaIFELSE: 'Rama A',
    objecionId: 'OBJ-03',
    objecionNombre: 'Proveedor Actual',
    estadoCRM: 'Esperando Decisión',
    dolorPrincipal:
      'Proveedor homologado actual no entrega certificaciones NR-17/ABERGO; auditores laborales exigieron adecuación.',
    tcoDiario: '$1.88 / día',
    argumentoTaranis:
      'Proponer convivencia técnica sin riesgo mediante Piloto Gratuito de 2 posiciones por 15 días en el laboratorio crítico con acompañamiento de ergonomista.',
    borradorCorreoHITL:
      'Estimado Dr. Roberto:\n\nSin interrumpir su contrato vigente, proponemos instalar un Piloto Gratuito de 2 estaciones (ErgoPro + SmartDesk) durante 15 días en su laboratorio crítico con acompañamiento de nuestro ergonomista y entrega de Laudo ABERGO / NR-17 [VALIDAR AGENDA PILOTO POR EJECUTIVO].\n\n¿Qué área prioritaria evaluamos primero?',
  },
  {
    id: '#1047',
    empresa: 'InovaPay Meios de Pagamento',
    sector: 'Fintech',
    contacto: 'Lucas Ferraz',
    cargo: 'Head de Workplace',
    email: 'lucas.ferraz@inovapay.com',
    productos: '32x ErgoPro Specialist + 18x SmartDesk Studio + 1x Silence Duo',
    valorUSD: 162400,
    ramaIFELSE: 'Rama A',
    objecionId: 'OBJ-01',
    objecionNombre: 'Precio',
    estadoCRM: 'Esperando contorno',
    dolorPrincipal:
      'Comparan cotización con fabricante local 30% más económico para remodelación de área de soporte.',
    tcoDiario: '$1.79 / día',
    argumentoTaranis:
      'Contrastación técnica de motores alemanes (<43 dB), garantía estructural de 5 años, Laudo NR-17 y reducción comprobada de 40% en ausentismo postural.',
    borradorCorreoHITL:
      'Hola, Lucas:\n\nAl evaluar la remodelación de InovaPay a 5 años, nuestros motores alemanes (<43 dB), garantía de 5 años e informes NR-17 diluyen la inversión a USD 1.79/día por colaborador, evitando el reemplazo temprano y reduciendo hasta 40% las quejas posturales [VALIDAR POR EJECUTIVO].\n\n¿Comparamos ambos escenarios en una llamada breve?',
  },
  {
    id: '#1048',
    empresa: 'Rede Orion Educação',
    sector: 'Educación',
    contacto: 'Patrícia Nogueira',
    cargo: 'Gerente Financiera',
    email: 'patricia@redeorion.edu.br',
    productos: '30x ErgoPro Core + 15x SmartDesk Studio',
    valorUSD: 113400,
    ramaIFELSE: 'Rama C',
    objecionId: 'OBJ-02',
    objecionNombre: 'Presupuesto Congelado',
    estadoCRM: 'En Nutrición Ejecutiva',
    dolorPrincipal:
      'Flujo de caja estacional por matrículas; necesitan renovar sede administrativa antes de auditoría interna.',
    tcoDiario: '$1.48 / día',
    argumentoTaranis:
      'Habilitar pago fraccionado 30/60/90 días previa validación de CNPJ (>2 años) + flete CIF bonificado (>USD 35,000).',
    borradorCorreoHITL:
      'Hola, Patrícia:\n\nPara acompañar el ciclo de matrículas de Rede Orion, podemos estructurar las 45 estaciones mediante facturación corporativa a 30/60/90 días vía boleto bancario, incluyendo flete CIF bonificado y los 45 laudos NR-17 para su auditoría [VALIDAR CRÉDITO CON FINANZAS].\n\n¿Te envío el cronograma de vencimientos?',
  },
  {
    id: '#1049',
    empresa: 'Nexo Consultoria Empresarial',
    sector: 'Consultoría',
    contacto: 'André Vasconcelos',
    cargo: 'Socio de Operaciones',
    email: 'andre@nexoconsultoria.com.br',
    productos: '24x ErgoPro Executive + 15x SmartDesk Studio',
    valorUSD: 139600,
    ramaIFELSE: 'Rama B',
    objecionId: 'OBJ-04',
    objecionNombre: 'Plazo de Entrega',
    estadoCRM: 'Esperando contorno',
    dolorPrincipal:
      'Mudanza de oficinas ejecutivas en 9 días hábiles; rechazan plazo estándar de 25 días.',
    tcoDiario: '$1.95 / día',
    argumentoTaranis:
      'Despacho prioritario en 7 días hábiles desde stock regulador CD Santa Catarina para el lote crítico y saldo programado con flete CIF gratis.',
    borradorCorreoHITL:
      'Hola, André:\n\nPara cumplir con la inauguración de Nexo Consultoria, activamos un plan de entrega escalonada desde nuestro CD en Santa Catarina: despachamos en 7 días hábiles las posiciones ejecutivas prioritarias con flete CIF gratuito (>USD 35,000) [VALIDAR LOTE EN CD POR EJECUTIVO].\n\n¿Confirmamos las cantidades del primer envío?',
  },
  {
    id: '#1050',
    empresa: 'Atlas Manufatura Pesada',
    sector: 'Industria',
    contacto: 'Eng. Marcos Tavares',
    cargo: 'Gerente de EHS / Seguridad',
    email: 'mtavares@atlasmanufatura.com.br',
    productos: '50x ErgoPro Specialist + 20x SmartDesk Pro Dual',
    valorUSD: 224100,
    ramaIFELSE: 'Rama A',
    objecionId: 'OBJ-03',
    objecionNombre: 'Proveedor Actual',
    estadoCRM: 'Negociación Travada',
    dolorPrincipal:
      'Compras insiste en mantener proveedor tradicional, pero EHS enfrenta multas del Ministerio del Trabajo por NR-17.',
    tcoDiario: '$1.82 / día',
    argumentoTaranis:
      'Piloto gratuito de 2 puestos por 15 días en sala de control industrial + entrega de Laudo ABERGO / ANSI-BIFMA X5.1 para blindar auditoría.',
    borradorCorreoHITL:
      'Estimado Ing. Marcos:\n\nPara respaldar a EHS frente a la fiscalización NR-17 sin frenar a Compras, proponemos instalar un Piloto Gratuito de 2 estaciones por 15 días en su sala de control con certificación ABERGO y ANSI/BIFMA X5.1 [VALIDAR FECHA CON EHS].\n\n¿Coordinamos la visita técnica esta semana?',
  },
  {
    id: '#1051',
    empresa: 'Solaris Energia Renovável',
    sector: 'Energía',
    contacto: 'Camila Ribeiro',
    cargo: 'Gerente de Facilities',
    email: 'camila.ribeiro@solarisenergia.com',
    productos:
      '35x ErgoPro Specialist + 22x SmartDesk Studio + 2x Silence Solo',
    valorUSD: 213500,
    ramaIFELSE: 'Rama B',
    objecionId: 'OBJ-05',
    objecionNombre: 'Duda de Customización',
    estadoCRM: 'Esperando Decisión',
    dolorPrincipal:
      'Proyecto certificado LEED requiere trazabilidad de madera FSC y acabados corporativos verde/grafito.',
    tcoDiario: '$1.85 / día',
    argumentoTaranis:
      'Personalización gratuita (>30 puestos), certificados forestales FSC, biblioteca BIM/Revit y envío express de muestras físicas en 48h.',
    borradorCorreoHITL:
      'Hola, Camila:\n\nPara cumplir con los requisitos LEED de Solaris Energia, confirmamos que nuestros tableros cuentan con certificación FSC y que al superar 30 posiciones la personalización de color no tiene costo adicional, enviando muestras físicas en 48h [VALIDAR MUESTRAS POR EJECUTIVO].\n\n¿Te comparto los certificados FSC y archivos BIM?',
  },
  {
    id: '#1052',
    empresa: 'Apex Capital Investimentos',
    sector: 'Finanzas',
    contacto: 'Rodrigo Bittencourt',
    cargo: 'COO',
    email: 'rodrigo@apexcapital.com.br',
    productos: '30x ErgoPro Executive + 14x SmartDesk Pro Dual',
    valorUSD: 174500,
    ramaIFELSE: 'Rama A',
    objecionId: 'OBJ-01',
    objecionNombre: 'Precio',
    estadoCRM: 'Esperando contorno',
    dolorPrincipal:
      'Mesa de operaciones requiere ergonomía de alto rendimiento pero cuestiona el ticket frente a marcas importadas genéricas.',
    tcoDiario: '$2.25 / día',
    argumentoTaranis:
      'Demostrar garantía estructural de 5 años, mecanismo Synchro-Tilt italiano, motores alemanes silenciosos y soporte técnico local en 24h.',
    borradorCorreoHITL:
      'Hola, Rodrigo:\n\nEn mesas de operación de alta exigencia, la continuidad operativa es clave: ErgoPro Executive incorpora mecanismo Synchro-Tilt italiano y garantía integral de 5 años, lo que representa USD 2.25/día por operador con soporte local en 24h [VALIDAR POR EJECUTIVO].\n\n¿Agendamos 10 minutos para revisar el TCO a 5 años?',
  },
  {
    id: '#1053',
    empresa: 'Hub Criativo Coworking',
    sector: 'Real Estate / Flex',
    contacto: 'Juliana Costa',
    cargo: 'Fundadora',
    email: 'juliana@hubcriativo.co',
    productos: '20x ErgoPro Core + 1x Silence Quad + 1x Silence Solo',
    valorUSD: 96000,
    ramaIFELSE: 'Rama C',
    objecionId: 'OBJ-02',
    objecionNombre: 'Presupuesto Congelado',
    estadoCRM: 'En Nutrición Ejecutiva',
    dolorPrincipal:
      'Alta demanda de cabinas acústicas por clientes corporativos, pero CAPEX comprometido en obra civil.',
    tcoDiario: '$1.65 / día',
    argumentoTaranis:
      'Esquema financiero 30/60/90 días que permite monetizar las cabinas Silence Quad (32 dB ISO 23351-1) antes del tercer vencimiento.',
    borradorCorreoHITL:
      'Hola, Juliana:\n\nPara que Hub Criativo monetice de inmediato las cabinas Silence Quad (atenuación 32 dB ISO 23351-1) sin frenar su obra civil, habilitamos facturación a 30/60/90 días con flete CIF incluido [VALIDAR CRÉDITO CON FINANZAS].\n\n¿Revisamos el flujo de cuotas esta semana?',
  },
  {
    id: '#1054',
    empresa: 'MetaData AI Labs',
    sector: 'Inteligencia Artificial',
    contacto: 'Thiago Martins',
    cargo: 'CTO',
    email: 'thiago@metadata.ai',
    productos: '25x ErgoPro Specialist + 18x SmartDesk Pro Dual',
    valorUSD: 147100,
    ramaIFELSE: 'Rama C',
    objecionId: 'OBJ-03',
    objecionNombre: 'Proveedor Actual',
    estadoCRM: 'Esperando Decisión',
    dolorPrincipal:
      'Insatisfacción con ruido de motores en escritorios del proveedor anterior durante sesiones de pair-programming.',
    tcoDiario: '$1.89 / día',
    argumentoTaranis:
      'Piloto comparativo de 15 días destacando el doble motor alemán ultra silencioso (<43 dB), anticolisión giroscópica y certificación ABERGO.',
    borradorCorreoHITL:
      'Hola, Thiago:\n\nSabemos lo crítico que es el silencio en equipos de IA: nuestras SmartDesk Pro Dual operan con doble motor alemán por debajo de 43 dB. Te proponemos un Piloto Gratuito de 2 estaciones por 15 días en su laboratorio para comprobarlo en vivo [VALIDAR PILOTO POR EJECUTIVO].\n\n¿Cuándo las instalamos?',
  },
  {
    id: '#1055',
    empresa: 'OmniVarejo Digital',
    sector: 'E-commerce / Retail',
    contacto: 'Fernanda Lima',
    cargo: 'Directora de RR. HH.',
    email: 'fernanda.lima@omnivarejo.com.br',
    productos: '42x ErgoPro Core + 16x SmartDesk Studio',
    valorUSD: 141700,
    ramaIFELSE: 'Rama C',
    objecionId: 'OBJ-01',
    objecionNombre: 'Precio',
    estadoCRM: 'Negociación Travada',
    dolorPrincipal:
      'Área de compras busca reducir costo unitario en equipamiento de centro de atención al cliente.',
    tcoDiario: '$1.42 / día',
    argumentoTaranis:
      'Calcular costo por empleado/día a 5 años (USD 1.42/día) + ahorro por eliminación de multas NR-17 y reemplazos anuales.',
    borradorCorreoHITL:
      'Hola, Fernanda:\n\nAl presentar este proyecto junto a Compras, el indicador clave es el costo real por puesto a 5 años: USD 1.42/día con garantía integral y 58 informes ergonómicos NR-17 incluidos, evitando recambios cada 14 meses [VALIDAR POR EJECUTIVO].\n\n¿Te envío el resumen ejecutivo de TCO para Compras?',
  },
  {
    id: '#1056',
    empresa: 'Prisma Advogados Associados',
    sector: 'Servicios Legales',
    contacto: 'Dr. Henrique Monteiro',
    cargo: 'Socio Administrador',
    email: 'hmonteiro@prismaadv.com.br',
    productos: '18x ErgoPro Executive + 1x Silence Duo',
    valorUSD: 108200,
    ramaIFELSE: 'Rama B',
    objecionId: 'OBJ-04',
    objecionNombre: 'Plazo de Entrega',
    estadoCRM: 'Esperando contorno',
    dolorPrincipal:
      'Inauguración de nuevo piso de socios en 8 días; requieren confidencialidad acústica inmediata.',
    tcoDiario: '$2.10 / día',
    argumentoTaranis:
      'Entrega express desde CD Santa Catarina (5–8 días útiles) + flete CIF gratuito por superar USD 35,000.',
    borradorCorreoHITL:
      'Estimado Dr. Henrique:\n\nConfirmamos disponibilidad inmediata en nuestro CD de Santa Catarina para despachar en 7 días hábiles las 18 ErgoPro Executive y la cabina acústica Silence Duo (32 dB) con flete CIF bonificado [VALIDAR RESERVA EN CD].\n\n¿Procedemos con la reserva del inventario hoy?',
  },
  {
    id: '#1057',
    empresa: 'Delta Suprimentos Industriais',
    sector: 'Distribución',
    contacto: 'Ricardo Gomes',
    cargo: 'Controller',
    email: 'rgomes@deltasuprimentos.com.br',
    productos: '25x ErgoPro Core + 11x SmartDesk Studio',
    valorUSD: 88500,
    ramaIFELSE: 'Rama C',
    objecionId: 'OBJ-02',
    objecionNombre: 'Presupuesto Congelado',
    estadoCRM: 'En Nutrición Ejecutiva',
    dolorPrincipal:
      'Política restrictiva de desembolsos al contado en el cierre de trimestre.',
    tcoDiario: '$1.49 / día',
    argumentoTaranis:
      'Aprobación crediticia rápida para pago a 30/60/90 días vía boleto bancario sin intereses + flete CIF gratis (>USD 35,000).',
    borradorCorreoHITL:
      'Hola, Ricardo:\n\nPara alinearnos a la política de tesorería de Delta Suprimentos, podemos aprobar el pedido bajo facturación a 30/60/90 días vía boleto bancario sin intereses, manteniendo el flete CIF bonificado [VALIDAR CRÉDITO CON FINANZAS].\n\n¿Te comparto la simulación de vencimientos?',
  },
  {
    id: '#1058',
    empresa: 'Prime Health Operadora',
    sector: 'Salud / Seguros',
    contacto: 'Dra. Cláudia Silveira',
    cargo: 'VP de Operaciones',
    email: 'claudia.silveira@primehealth.com.br',
    productos: '65x ErgoPro Specialist + 30x SmartDesk Studio + 2x Silence Duo',
    valorUSD: 298800,
    ramaIFELSE: 'Rama A',
    objecionId: 'OBJ-03',
    objecionNombre: 'Proveedor Actual',
    estadoCRM: 'Negociación Travada',
    dolorPrincipal:
      'Contrato marco vigente con otro proveedor, pero alto índice de licencias médicas en central de regulación 24h.',
    tcoDiario: '$1.81 / día',
    argumentoTaranis:
      'Piloto gratuito de 2 puestos por 15 días en la central médica + informe ergonómico individualizado PDF y certificación ABERGO.',
    borradorCorreoHITL:
      'Estimada Dra. Cláudia:\n\nPara reducir las licencias médicas en su central 24h sin afectar su contrato marco actual, instalamos sin costo 2 estaciones piloto durante 15 días con evaluación de ergonomista certificado y Laudo NR-17 [VALIDAR PILOTO POR EJECUTIVO].\n\n¿Qué turno de la central priorizamos?',
  },
  {
    id: '#1059',
    empresa: 'Aurora Cosméticos S.A.',
    sector: 'Consumo Masivo',
    contacto: 'Renata Alves',
    cargo: 'Directora de Marca & Espacios',
    email: 'renata.alves@auroracosmeticos.com',
    productos: '38x ErgoPro Specialist + 20x SmartDesk Studio + 1x Silence Duo',
    valorUSD: 180500,
    ramaIFELSE: 'Rama B',
    objecionId: 'OBJ-05',
    objecionNombre: 'Duda de Customización',
    estadoCRM: 'Esperando Decisión',
    dolorPrincipal:
      'Showroom corporativo exige paleta cromática exclusiva y certificación ambiental.',
    tcoDiario: '$1.84 / día',
    argumentoTaranis:
      'Personalización sin costo (>30 posiciones) + muestras físicas en 48h, tableros FSC certificados y biblioteca BIM gratuita.',
    borradorCorreoHITL:
      'Hola, Renata:\n\nAl superar las 30 posiciones, Aurora Cosméticos accede sin costo adicional a nuestra personalización de tejidos mesh y tableros FSC certificados, recibiendo muestras físicas en 48h para validación estética [VALIDAR MUESTRAS POR EJECUTIVO].\n\n¿Confirmamos el envío del muestrario?',
  },
  {
    id: '#1060',
    empresa: 'Zenith Seguradora Nacional',
    sector: 'Seguros',
    contacto: 'Marcelo Queiroz',
    cargo: 'Director de Compras Corporativas',
    email: 'm.queiroz@zenithseguros.com.br',
    productos:
      '90x ErgoPro Specialist + 45x SmartDesk Pro Dual + 2x Silence Quad',
    valorUSD: 488000,
    ramaIFELSE: 'Rama A',
    objecionId: 'OBJ-01',
    objecionNombre: 'Precio',
    estadoCRM: 'Negociación Travada',
    dolorPrincipal:
      'Licitación corporativa con fuerte presión de precio por volumen frente a competidores low-cost.',
    tcoDiario: '$1.92 / día',
    argumentoTaranis:
      'Business case de TCO a 5 años para comité financiero, garantía integral de 5 años, flete CIF gratis y 135 laudos NR-17/ABERGO.',
    borradorCorreoHITL:
      'Estimado Marcelo:\n\nPara el comité de licitación de Zenith Seguradora, preparamos el análisis de Costo Total de Propiedad a 5 años: USD 1.92/día por colaborador con garantía integral de 5 años, flete CIF gratuito y 135 informes ergonómicos NR-17/ABERGO incluidos [VALIDAR POR EJECUTIVO].\n\n¿Lo revisamos juntos antes del comité?',
  },
  {
    id: '#1061',
    empresa: 'NeoOffice Soluções',
    sector: 'Servicios B2B',
    contacto: 'Gabriel Rocha',
    cargo: 'Gerente General',
    email: 'gabriel@neooffice.com.br',
    productos: '15x ErgoPro Core + 8x SmartDesk Compact',
    valorUSD: 58500,
    ramaIFELSE: 'Rama C',
    objecionId: 'OBJ-02',
    objecionNombre: 'Presupuesto Congelado',
    estadoCRM: 'Esperando contorno',
    dolorPrincipal:
      'Presupuesto ajustado por inversión en software CRM; buscan mejorar productividad sin descapitalizarse.',
    tcoDiario: '$1.45 / día',
    argumentoTaranis:
      'Financiamiento directo 30/60/90 días vía boleto bancario + flete CIF gratuito (>USD 35,000) y garantía de 3–5 años.',
    borradorCorreoHITL:
      'Hola, Gabriel:\n\nPara equipar las 23 estaciones de NeoOffice sin afectar su flujo de caja trimestral, habilitamos pago corporativo a 30/60/90 días con flete CIF bonificado (>USD 35,000) y los 23 laudos NR-17 incluidos [VALIDAR CRÉDITO CON FINANZAS].\n\n¿Activamos la evaluación crediticia hoy?',
  },
];

// ============================================================================
// MATRIZ OFICIAL DE LAS 5 OBJECIONES B2B (PLAYBOOK CONSULTIVO)
// ============================================================================

const OBJECTIONS_PLAYBOOK: ObjecionB2B[] = [
  {
    id: 'OBJ-02',
    tituloCorto: 'Presupuesto Congelado',
    titulo: 'OBJ-02: Presupuesto Congelado ("CAPEX cerrado por el CFO")',
    leadsCount: 5,
    valorTotalUSD: 1158300,
    color: '#f59e0b',
    descripcionCorta:
      'El cliente pospone la compra alegando cierre de CAPEX trimestral.',
    argumentoConsultivo:
      'Reencuadrar de CAPEX discrecional a mitigación de riesgo operacional y retención de talento. Estructurar la operación mediante facturación corporativa extendida a 30/60/90 días vía boleto bancario (CNPJ >2 años) sin descapitalizar la caja actual.',
    evidenciaOficial: [
      'Facturación 30/60/90 días',
      'ROI por reducción de turnover TI/B2B',
      'Flete CIF gratis (>USD 35,000)',
    ],
    promptCopiloto:
      'Actúa como Consultor Comercial B2B de Taranis Black. El prospecto [Empresa] tiene el CAPEX congelado. Redacta un correo dirigido al CFO explicando cómo estructurar el pedido a 30/60/90 días sin descapitalizar caja, justificando el ROI por reducción de turnover y ausentismo.',
  },
  {
    id: 'OBJ-05',
    tituloCorto: 'Customización / BIM',
    titulo: 'OBJ-05: Duda de Customización y Estética ("Integración ESG/BIM")',
    leadsCount: 3,
    valorTotalUSD: 1029500,
    color: '#38bdf8',
    descripcionCorta:
      'Estudios de arquitectura y facilities exigen colores corporativos y planos 3D.',
    argumentoConsultivo:
      'Conectar al cliente con nuestro Núcleo de Ingeniería de Aplicación: ofrecer personalización sin costo en tejidos mesh y tableros FSC certificados para pedidos >30 posiciones (+5 días hábiles), muestras físicas en 48h y biblioteca 3D/BIM (Revit/SketchUp) gratuita.',
    evidenciaOficial: [
      'Customización gratis (>30 puestos)',
      'Biblioteca 3D/BIM (Revit) gratuita',
      'Muestras físicas en 48h + FSC',
    ],
    promptCopiloto:
      'Actúa como Consultor Técnico B2B de Taranis Black. El estudio/facilities de [Empresa] exige acabados personalizados y criterios ESG/BIM para >30 puestos. Redacta una respuesta ofreciendo biblioteca BIM gratuita, muestras físicas en 48h, certificación FSC y personalización sin costo.',
  },
  {
    id: 'OBJ-01',
    tituloCorto: 'Precio Competidor',
    titulo: 'OBJ-01: Precio ("El competidor es un 30% más barato")',
    leadsCount: 5,
    valorTotalUSD: 932480,
    color: '#10b981',
    descripcionCorta:
      'Comparación directa por precio unitario frente a mobiliario genérico.',
    argumentoConsultivo:
      'Redirigir del precio unitario al Costo Total de Propiedad (TCO a 5 años: <USD 1.90/día por colaborador). Contrastar la garantía estructural de 5 años, motores alemanes (<43 dB) y Laudo NR-17/ABERGO frente a sillas genéricas que se reemplazan cada 14 meses.',
    evidenciaOficial: [
      'TCO < USD 1.90 / día (5 años)',
      'Garantía estructural 5 años',
      'Informe NR-17 / ABERGO incluido',
    ],
    promptCopiloto:
      'Actúa como Ejecutivo Senior B2B de Taranis Black. El cliente [Empresa] objeta que el competidor cobra 30% menos por [Producto]. Redacta una respuesta empática que NO ofrezca descuentos fuera de política, calcule el TCO a 5 años (<USD 1.90/día), contraste la durabilidad frente a sillas de 14 meses y destaque el Informe Técnico NR-17/ABERGO incluido.',
  },
  {
    id: 'OBJ-03',
    tituloCorto: 'Proveedor Actual',
    titulo: 'OBJ-03: Proveedor Actual ("Ya tenemos proveedor homologado")',
    leadsCount: 4,
    valorTotalUSD: 859450,
    color: '#a855f7',
    descripcionCorta:
      'Inercia de Compras con proveedor tradicional sin certificaciones ergonómicas.',
    argumentoConsultivo:
      'Evitar confrontar al proveedor actual y proponer convivencia técnica mediante un Piloto Gratuito de 2 posiciones por 15 días con acompañamiento de ergonomistas certificados en áreas críticas auditadas bajo norma NR-17.',
    evidenciaOficial: [
      'Piloto gratuito 2 puestos / 15 días',
      'Certificación ANSI/BIFMA X5.1',
      'Acompañamiento de ergonomista',
    ],
    promptCopiloto:
      'Actúa como Especialista en Cuentas Corporativas de Taranis Black. [Empresa] mantiene su proveedor tradicional pero enfrenta riesgos NR-17. Redacta una propuesta de piloto gratuito de 2 estaciones por 15 días sin romper su contrato actual, respaldado por nuestro laudo ABERGO.',
  },
  {
    id: 'OBJ-04',
    tituloCorto: 'Plazo de Entrega',
    titulo: 'OBJ-04: Plazo de Entrega ("20–25 días es demasiado largo")',
    leadsCount: 3,
    valorTotalUSD: 447000,
    color: '#f43f5e',
    descripcionCorta:
      'Mudanzas o inauguraciones urgentes en menos de 10 días hábiles.',
    argumentoConsultivo:
      'Activar el inventario regulador de pronta entrega del CD de Santa Catarina (5–8 días útiles) mediante entrega escalonada: despacho prioritario en 7 días hábiles del lote crítico y saldo programado, con flete CIF bonificado (>USD 35,000).',
    evidenciaOficial: [
      'Stock regulador CD Santa Catarina',
      'Entrega escalonada en 7 días hábiles',
      'Flete CIF gratis Sur/Sudeste',
    ],
    promptCopiloto:
      'Actúa como Gerente de Cuentas de Taranis Black. [Empresa] necesita equipar su oficina en 8 días. Propón un plan de entrega escalonada desde el CD de Santa Catarina en 7 días hábiles para las posiciones urgentes, aplicando flete CIF si supera USD 35,000.',
  },
];

// ============================================================================
// DATOS DE PROYECCIÓN TRIMESTRAL B2B Y MIX DE PORTAFOLIO
// ============================================================================

const BASE_QUARTERLY_FORECAST: DatoProyeccionTrimestral[] = [
  {
    trimestre: 'T1',
    ingresosB2B_AsIs: 7750000,
    ingresosB2B_IA: 8140000,
    cargaCRM_AsIs: 42,
    cargaCRM_IA: 18,
  },
  {
    trimestre: 'T2',
    ingresosB2B_AsIs: 8200000,
    ingresosB2B_IA: 8860000,
    cargaCRM_AsIs: 43,
    cargaCRM_IA: 15,
  },
  {
    trimestre: 'T3',
    ingresosB2B_AsIs: 8600000,
    ingresosB2B_IA: 9630000,
    cargaCRM_AsIs: 44,
    cargaCRM_IA: 14,
  },
  {
    trimestre: 'T4',
    ingresosB2B_AsIs: 9050000,
    ingresosB2B_IA: 10490000,
    cargaCRM_AsIs: 45,
    cargaCRM_IA: 13,
  },
];

const PRODUCT_MIX_DATA: MixProductoB2B[] = [
  { name: 'Taranis ErgoPro', share: 48.5, valorUSD: 2276435, color: '#f59e0b' },
  {
    name: 'Taranis SmartDesk',
    share: 27.5,
    valorUSD: 1290762,
    color: '#10b981',
  },
  { name: 'Taranis Silence', share: 18.0, valorUSD: 844862, color: '#38bdf8' },
  { name: 'Accesorios', share: 6.0, valorUSD: 281621, color: '#94a3b8' },
];

const SCENARIO_CONFIGS: Record<EscenarioProyeccion, ConfiguracionEscenario> = {
  conservador: {
    key: 'conservador',
    label: 'Conservador (+15% conv.)',
    liftConversion: 0.15,
    factorCierre: 0.24,
    multiplicadorTrimestral: 0.97,
  },
  base: {
    key: 'base',
    label: 'Base Auditado (+20% conv.)',
    liftConversion: 0.2,
    factorCierre: 0.28,
    multiplicadorTrimestral: 1.0,
  },
  acelerado: {
    key: 'acelerado',
    label: 'Acelerado (+28% conv.)',
    liftConversion: 0.28,
    factorCierre: 0.34,
    multiplicadorTrimestral: 1.05,
  },
};

// ============================================================================
// FUNCIONES UTILITARIAS TIPADAS
// ============================================================================

const formatUSD = (value: number, compact = false): string => {
  if (compact) {
    if (Math.abs(value) >= 1_000_000) {
      return `$${(value / 1_000_000).toFixed(2)}M`;
    }
    if (Math.abs(value) >= 1_000) {
      return `$${(value / 1_000).toFixed(0)}k`;
    }
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
};

// ============================================================================
// COMPONENTE PRINCIPAL: EXECUTIVE REVENUE & B2B AI COMMAND CENTER (App.tsx)
// ============================================================================

export default function App(): React.ReactElement {
  // Estados globales con tipado explícito
  const [selectedRama, setSelectedRama] = useState<RamaFiltro>('TODOS');
  const [scenario, setScenario] = useState<EscenarioProyeccion>('base');
  const [activeTab, setActiveTab] = useState<TabActiva>('pipeline');
  const [selectedObjectionId, setSelectedObjectionId] =
    useState<ObjecionID>('OBJ-02');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [tableObjectionFilter, setTableObjectionFilter] = useState<
    'ALL' | ObjecionID
  >('ALL');
  const [activeProspectModal, setActiveProspectModal] =
    useState<ProspectoCRM | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);

  // Estados del Simulador Interactivo de Sensibilidad Comercial (Pestaña 2)
  const [simCrmReductionPct, setSimCrmReductionPct] = useState<number>(25);
  const [simCloseLiftPct, setSimCloseLiftPct] = useState<number>(20);
  const [simRepsCount, setSimRepsCount] = useState<number>(24);

  // Total auditado del CRM (USD 4,693,680)
  const totalAuditedPipelineUSD = useMemo<number>(
    () => PROSPECTS_DATA.reduce((acc, p) => acc + p.valorUSD, 0),
    []
  );

  // Filtrado de prospectos según Rama IF/ELSE seleccionada
  const ramaFilteredProspects = useMemo<ProspectoCRM[]>(() => {
    if (selectedRama === 'TODOS') return PROSPECTS_DATA;
    return PROSPECTS_DATA.filter((p) => p.ramaIFELSE === selectedRama);
  }, [selectedRama]);

  // Cálculo dinámico de los 4 KPIs ejecutivos
  const kpiMetrics = useMemo(() => {
    const pipelineTotal = ramaFilteredProspects.reduce(
      (acc, p) => acc + p.valorUSD,
      0
    );
    const ratioRama =
      totalAuditedPipelineUSD > 0 ? pipelineTotal / totalAuditedPipelineUSD : 1;

    // ~12,480 h/año ahorradas en Ruta 1 (10h/sem * 24 reps * 52 sem)
    const hoursSaved = Math.round(12480 * ratioRama);
    const opexSavedUSD = hoursSaved * 20;

    const activeScenario = SCENARIO_CONFIGS[scenario];
    const liftPct = (activeScenario.liftConversion * 100).toFixed(0);
    const incremental90d = Math.round(
      pipelineTotal *
        activeScenario.factorCierre *
        activeScenario.liftConversion *
        2.5
    );

    return {
      pipelineTotal,
      accountsCount: ramaFilteredProspects.length,
      hoursSaved,
      opexSavedUSD,
      liftPct,
      incremental90d,
    };
  }, [ramaFilteredProspects, scenario, totalAuditedPipelineUSD]);

  // Distribución del pipeline por Rama IF/ELSE
  const ramaDistributionData = useMemo<DistribucionRama[]>(() => {
    const ramas: { key: RamaIFELSE; nombre: string; color: string }[] = [
      {
        key: 'Rama A',
        nombre: 'Rama A: Enterprise (≥$150k)',
        color: '#f59e0b',
      },
      { key: 'Rama B', nombre: 'Rama B: Urgentes / BIM', color: '#10b981' },
      {
        key: 'Rama C',
        nombre: 'Rama C: Mid-Market (<$150k)',
        color: '#38bdf8',
      },
    ];

    return ramas.map((r) => {
      const items = PROSPECTS_DATA.filter((p) => p.ramaIFELSE === r.key);
      return {
        ramaKey: r.key,
        nombre: r.nombre,
        valorUSD: items.reduce((acc, item) => acc + item.valorUSD, 0),
        cuentas: items.length,
        color: r.color,
      };
    });
  }, []);

  // Recalibración dinámica de las 5 objeciones según los prospectos filtrados
  const objectionsChartData = useMemo<ObjecionB2B[]>(() => {
    return OBJECTIONS_PLAYBOOK.map((obj) => {
      const matching = ramaFilteredProspects.filter(
        (p) => p.objecionId === obj.id
      );
      return {
        ...obj,
        leadsCount: matching.length,
        valorTotalUSD: matching.reduce((acc, p) => acc + p.valorUSD, 0),
      };
    });
  }, [ramaFilteredProspects]);

  // Playbook activo seleccionado
  const activePlaybook = useMemo<ObjecionB2B>(() => {
    return (
      objectionsChartData.find((o) => o.id === selectedObjectionId) ||
      objectionsChartData[0]
    );
  }, [objectionsChartData, selectedObjectionId]);

  // Filtrado de la tabla de las 20 cuentas del CRM
  const tableProspects = useMemo<ProspectoCRM[]>(() => {
    const query = searchTerm.trim().toLowerCase();
    return ramaFilteredProspects.filter((p) => {
      const matchesObj =
        tableObjectionFilter === 'ALL' || p.objecionId === tableObjectionFilter;
      const matchesSearch =
        !query ||
        p.empresa.toLowerCase().includes(query) ||
        p.contacto.toLowerCase().includes(query) ||
        p.sector.toLowerCase().includes(query) ||
        p.id.toLowerCase().includes(query);
      return matchesObj && matchesSearch;
    });
  }, [ramaFilteredProspects, tableObjectionFilter, searchTerm]);

  // Serie trimestral ajustada al escenario activo
  const quarterlyChartData = useMemo<DatoProyeccionTrimestral[]>(() => {
    const mult = SCENARIO_CONFIGS[scenario].multiplicadorTrimestral;
    return BASE_QUARTERLY_FORECAST.map((row) => ({
      ...row,
      ingresosB2B_IA: Math.round(row.ingresosB2B_IA * mult),
    }));
  }, [scenario]);

  // Simulador interactivo de sensibilidad comercial
  const simulatorResults = useMemo(() => {
    const weeklyHoursSavedPerRep = 40 * (simCrmReductionPct / 100);
    const totalAnnualHoursSaved = Math.round(
      weeklyHoursSavedPerRep * 52 * simRepsCount
    );
    const directProductivitySavings = totalAnnualHoursSaved * 20;
    const incrementalB2BRevenue = Math.round(
      33_600_000 * 0.25 * (simCloseLiftPct / 100)
    );
    const investmentRuta1 = 22000;
    const annualContribution =
      directProductivitySavings + incrementalB2BRevenue * 0.22;
    const paybackDays =
      annualContribution > 0
        ? Math.max(5, Math.round((investmentRuta1 / annualContribution) * 365))
        : 30;

    return {
      totalAnnualHoursSaved,
      directProductivitySavings,
      incrementalB2BRevenue,
      paybackDays,
    };
  }, [simCrmReductionPct, simCloseLiftPct, simRepsCount]);

  // Manejadores tipados de eventos
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value);
  };

  const handleObjectionFilterChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ): void => {
    setTableObjectionFilter(e.target.value as 'ALL' | ObjecionID);
  };

  const handleCopyPrompt = (text: string): void => {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(text);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500/30">
      {/* =================================================================== */}
      {/* HEADER EJECUTIVO C-LEVEL + SELECTORES DINÁMICOS                      */}
      {/* =================================================================== */}
      <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/90 px-4 sm:px-8 py-4 shadow-xl shadow-black/30">
        <div className="max-w-7xl mx-auto flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          {/* Identidad Corporativa */}
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
              <Briefcase className="w-5 h-5 text-slate-950 stroke-[2.4]" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                TARANIS BLACK{' '}
                <span className="text-slate-600 font-normal mx-1">|</span>
                <span className="text-amber-400">
                  Executive Revenue &amp; B2B AI Command Center
                </span>
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Ruta 1: Ventas y Gestión Comercial · Canal B2B ($33.6M / 70% de
                $48.5M Ingresos Brutos) · Crecimiento &gt;35% anual
              </p>
            </div>
          </div>

          {/* Controles Interactivos Tipados */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Selector de Segmento / Rama IF-ELSE */}
            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 overflow-x-auto">
              <span className="px-2 text-[11px] font-semibold text-slate-400 flex items-center gap-1 shrink-0">
                <Filter className="w-3.5 h-3.5 text-amber-400" />
                Segmento:
              </span>
              {(
                [
                  { key: 'TODOS', label: 'Todos (20 Cuentas)' },
                  { key: 'Rama A', label: 'Rama A: Enterprise ≥$150k' },
                  { key: 'Rama B', label: 'Rama B: Urgentes/BIM' },
                  { key: 'Rama C', label: 'Rama C: Mid-Market <$150k' },
                ] as { key: RamaFiltro; label: string }[]
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedRama(item.key)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    selectedRama === item.key
                      ? 'bg-amber-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Selector de Escenario de Proyección */}
            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
              <span className="px-2 text-[11px] font-semibold text-slate-400 flex items-center gap-1 shrink-0">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                Escenario:
              </span>
              {(
                Object.values(SCENARIO_CONFIGS) as ConfiguracionEscenario[]
              ).map((cfg) => (
                <button
                  key={cfg.key}
                  type="button"
                  onClick={() => setScenario(cfg.key)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    scenario === cfg.key
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  {cfg.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pestañas de Navegación */}
        <div className="max-w-7xl mx-auto mt-4 pt-3 border-t border-slate-800/80 flex gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('pipeline')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'pipeline'
                ? 'bg-amber-500/15 text-amber-400 border border-amber-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Target className="w-4 h-4" />
            1. Pipeline &amp; Objeciones B2B
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('proyeccion')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'proyeccion'
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            2. Proyección &amp; Simulador ROI
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('gobernanza')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'gobernanza'
                ? 'bg-sky-500/15 text-sky-400 border border-sky-500/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            3. Copiloto Roleplay &amp; Gobernanza
          </button>
        </div>
      </header>

      {/* =================================================================== */}
      {/* CONTENIDO PRINCIPAL                                                 */}
      {/* =================================================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-6">
        {/* ================================================================= */}
        {/* 4 TARJETAS KPI PRINCIPALES DE ALTO IMPACTO                        */}
        {/* ================================================================= */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* KPI 1 */}
          <div className="bg-slate-900 border border-slate-800/90 rounded-2xl p-5 flex flex-col justify-between hover:border-amber-500/40 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Pipeline B2B Activo
              </span>
              <div className="p-2 rounded-lg bg-amber-500/15 text-amber-400">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <div className="my-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {formatUSD(kpiMetrics.pipelineTotal)}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                <strong className="text-amber-300">
                  {kpiMetrics.accountsCount} cuentas
                </strong>{' '}
                activas · Canal B2B = 70% ($33.6M de $48.5M)
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-amber-400 font-semibold">
                280 colaboradores
              </span>
              <span className="text-slate-400">Crec. &gt;35% anual</span>
            </div>
          </div>

          {/* KPI 2 */}
          <div className="bg-slate-900 border border-slate-800/90 rounded-2xl p-5 flex flex-col justify-between hover:border-emerald-500/40 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Tiempo Comercial Recuperado
              </span>
              <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="my-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 tracking-tight">
                ~{kpiMetrics.hoursSaved.toLocaleString('en-US')} h/año
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Carga CRM:{' '}
                <span className="text-rose-400 line-through">&gt;40%</span> →{' '}
                <strong className="text-emerald-300">&lt;15%</strong> ·
                Respuesta &lt;1h
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-emerald-400 font-semibold">
                Ahorro: {formatUSD(kpiMetrics.opexSavedUSD)}/año
              </span>
              <span className="text-slate-400">24 perfiles B2B</span>
            </div>
          </div>

          {/* KPI 3 */}
          <div className="bg-slate-900 border border-slate-800/90 rounded-2xl p-5 flex flex-col justify-between hover:border-sky-500/40 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Conversión a Reunión &amp; Cierre
              </span>
              <div className="p-2 rounded-lg bg-sky-500/15 text-sky-400">
                <Target className="w-4 h-4" />
              </div>
            </div>
            <div className="my-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                +{kpiMetrics.liftPct}%{' '}
                <span className="text-base font-bold text-sky-400">lift</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Copiloto TCO/NR-17 + Motor{' '}
                <strong className="text-slate-200">IF/ELSE 14 días</strong>
              </p>
            </div>
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-sky-400 font-semibold">
                5 Objeciones Cubiertas
              </span>
              <span className="text-slate-400">HITL Validado</span>
            </div>
          </div>

          {/* KPI 4 */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 border border-amber-500/40 rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                Ingreso Incremental (90 Días)
              </span>
              <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                <Award className="w-4 h-4" />
              </div>
            </div>
            <div className="my-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 tracking-tight">
                +{formatUSD(kpiMetrics.incremental90d)}
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Ruta 1: <strong className="text-white">$249.6k/año</strong>{' '}
                ahorro + ingresos directos
              </p>
            </div>
            <div className="pt-3 border-t border-amber-500/20 flex items-center justify-between text-xs">
              <span className="text-emerald-400 font-bold">
                ROI Ruta 0: 2,617%
              </span>
              <span className="text-amber-300">$2.04M Portafolio</span>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* PESTAÑA 1: PIPELINE & OBJECIONES B2B                              */}
        {/* ================================================================= */}
        {activeTab === 'pipeline' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Gráfico de Barras por Objeción */}
              <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
                <div className="mb-4">
                  <h2 className="text-base font-bold text-white">
                    Pipeline por Objeción B2B (
                    {formatUSD(kpiMetrics.pipelineTotal)} ·{' '}
                    {kpiMetrics.accountsCount} Leads)
                  </h2>
                  <p className="text-xs text-slate-400">
                    Haz clic en cualquier barra o píldora para inspeccionar el
                    argumento consultivo y prompt del Copiloto
                  </p>
                </div>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={objectionsChartData}
                      layout="vertical"
                      margin={{ top: 5, right: 25, left: 10, bottom: 5 }}
                      onClick={(state) => {
                        if (state?.activeTooltipIndex != null) {
                          const idx = Number(state.activeTooltipIndex);
                          if (!Number.isNaN(idx) && objectionsChartData[idx]) {
                            setSelectedObjectionId(objectionsChartData[idx].id);
                          }
                        }
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#1e293b"
                        horizontal={false}
                      />
                      <XAxis
                        type="number"
                        stroke="#94a3b8"
                        fontSize={11}
                        tickFormatter={(v: number) => formatUSD(v, true)}
                      />
                      <YAxis
                        type="category"
                        dataKey="tituloCorto"
                        stroke="#e2e8f0"
                        fontSize={12}
                        width={135}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(245, 158, 11, 0.08)' }}
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderColor: '#334155',
                          borderRadius: '12px',
                          fontSize: '12px',
                        }}
                        formatter={(value, _name, item) => {
                          const num = Number(
                            Array.isArray(value) ? value[0] : value ?? 0
                          );
                          const payload = item?.payload as
                            | ObjecionB2B
                            | undefined;
                          return [
                            `${formatUSD(num)} (${
                              payload?.leadsCount ?? 0
                            } leads)`,
                            'Pipeline en Riesgo',
                          ];
                        }}
                      />
                      <Bar
                        dataKey="valorTotalUSD"
                        radius={[0, 6, 6, 0]}
                        className="cursor-pointer"
                      >
                        {objectionsChartData.map((entry) => (
                          <Cell
                            key={entry.id}
                            fill={
                              entry.id === selectedObjectionId
                                ? '#f59e0b'
                                : '#334155'
                            }
                            stroke={
                              entry.id === selectedObjectionId
                                ? '#fbbf24'
                                : 'none'
                            }
                            strokeWidth={2}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-800 flex flex-wrap gap-2">
                  {objectionsChartData.map((obj) => (
                    <button
                      key={obj.id}
                      type="button"
                      onClick={() => setSelectedObjectionId(obj.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        selectedObjectionId === obj.id
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {obj.id} ({obj.leadsCount})
                    </button>
                  ))}
                </div>
              </div>

              {/* Panel Dinámico del Playbook Consultivo */}
              <div className="lg:col-span-5 bg-slate-900 border border-amber-500/40 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md text-xs font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Playbook Consultivo Activo
                    </span>
                    <span className="text-xs font-bold text-emerald-400">
                      {formatUSD(activePlaybook.valorTotalUSD)} (
                      {activePlaybook.leadsCount} leads)
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    {activePlaybook.titulo}
                  </h3>
                  <p className="text-xs text-slate-400 mb-3">
                    {activePlaybook.descripcionCorta}
                  </p>

                  <div className="bg-emerald-950/25 border border-emerald-500/30 rounded-xl p-3.5 mb-3">
                    <span className="text-[11px] font-bold uppercase text-emerald-400 block mb-1">
                      ✓ Argumentación Consultiva Taranis Black:
                    </span>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {activePlaybook.argumentoConsultivo}
                    </p>
                  </div>

                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold uppercase text-sky-400">
                        Prompt Operativo del Copiloto:
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyPrompt(activePlaybook.promptCopiloto)
                        }
                        className="inline-flex items-center gap-1 text-[11px] text-amber-400 hover:text-amber-300 font-semibold cursor-pointer"
                      >
                        {copiedPrompt ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        {copiedPrompt ? 'Copiado' : 'Copiar prompt'}
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-300 italic leading-relaxed">
                      &ldquo;{activePlaybook.promptCopiloto}&rdquo;
                    </p>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                    Evidencias Técnicas &amp; Políticas:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activePlaybook.evidenciaOficial.map((pt) => (
                      <span
                        key={pt}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-xs font-semibold text-amber-300"
                      >
                        {pt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Distribución por Rama IF/ELSE + Mix de Portafolio */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
                <h3 className="text-base font-bold text-white mb-1">
                  Segmentación del Pipeline por Rama IF/ELSE
                </h3>
                <p className="text-xs text-slate-400 mb-4">
                  Enrutamiento automatizado según ticket estimado y objeción
                  dominante
                </p>
                <div className="space-y-3.5">
                  {ramaDistributionData.map((item) => {
                    const pct = (
                      (item.valorUSD / totalAuditedPipelineUSD) *
                      100
                    ).toFixed(1);
                    return (
                      <div
                        key={item.ramaKey}
                        className="bg-slate-950 border border-slate-800 rounded-xl p-3.5"
                      >
                        <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                          <span className="font-bold text-white">
                            {item.nombre}
                          </span>
                          <span className="font-extrabold text-amber-400">
                            {formatUSD(item.valorUSD)} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${pct}%`,
                              backgroundColor: item.color,
                            }}
                          />
                        </div>
                        <div className="mt-1.5 flex justify-between text-[11px] text-slate-400">
                          <span>{item.cuentas} cuentas corporativas</span>
                          <span>
                            Ticket prom:{' '}
                            {formatUSD(
                              Math.round(item.valorUSD / item.cuentas)
                            )}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white mb-1">
                    Mix de Portafolio Ergonómico B2B
                  </h3>
                  <p className="text-xs text-slate-400 mb-2">
                    Garantía estructural 5 años · Certificación NR-17 / ABERGO /
                    ANSI-BIFMA X5.1
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4">
                  <div className="h-52 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={PRODUCT_MIX_DATA}
                          dataKey="share"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={48}
                          outerRadius={78}
                          paddingAngle={3}
                        >
                          {PRODUCT_MIX_DATA.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0f172a',
                            borderColor: '#334155',
                            borderRadius: '10px',
                            fontSize: '12px',
                          }}
                          formatter={(val, name, item) => {
                            const pct = Number(
                              Array.isArray(val) ? val[0] : val ?? 0
                            );
                            const payload = item?.payload as
                              | MixProductoB2B
                              | undefined;
                            const usdLabel = payload?.valorUSD
                              ? ` (${formatUSD(payload.valorUSD)})`
                              : '';
                            return [
                              `${pct}%${usdLabel}`,
                              String(name ?? 'Participación'),
                            ];
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="space-y-2.5">
                    {PRODUCT_MIX_DATA.map((prod) => (
                      <div
                        key={prod.name}
                        className="flex items-center justify-between text-xs bg-slate-950 px-3 py-2 rounded-lg border border-slate-800/80"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: prod.color }}
                          />
                          <span className="font-semibold text-slate-200">
                            {prod.name}
                          </span>
                        </div>
                        <span className="font-bold text-white">
                          {prod.share}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tabla Buscable y Filtrable de las 20 Cuentas Reales del CRM */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
                <div>
                  <h3 className="text-base font-bold text-white">
                    Explorador de Cuentas Activas del CRM B2B (
                    {tableProspects.length} de {ramaFilteredProspects.length}{' '}
                    cuentas)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Haz clic en &ldquo;Ver Estrategia IA&rdquo; para abrir el
                    argumento consultivo, TCO y borrador HITL
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={handleSearchChange}
                      placeholder="Buscar empresa, decisor o ID..."
                      className="bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <select
                    value={tableObjectionFilter}
                    onChange={handleObjectionFilterChange}
                    className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer"
                  >
                    <option value="ALL">Todas las objeciones</option>
                    <option value="OBJ-01">OBJ-01: Precio</option>
                    <option value="OBJ-02">
                      OBJ-02: Presupuesto Congelado
                    </option>
                    <option value="OBJ-03">OBJ-03: Proveedor Actual</option>
                    <option value="OBJ-04">OBJ-04: Plazo de Entrega</option>
                    <option value="OBJ-05">
                      OBJ-05: Duda de Customización
                    </option>
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider">
                      <th className="py-3 px-3">ID</th>
                      <th className="py-3 px-3">Empresa / Sector</th>
                      <th className="py-3 px-3">Contacto</th>
                      <th className="py-3 px-3">Objeción</th>
                      <th className="py-3 px-3">Rama</th>
                      <th className="py-3 px-3 text-right">Valor USD</th>
                      <th className="py-3 px-3 text-center">Copiloto IA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {tableProspects.map((prospect) => (
                      <tr
                        key={prospect.id}
                        className="hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="py-3 px-3 font-mono font-bold text-amber-400">
                          {prospect.id}
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-bold text-white">
                            {prospect.empresa}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {prospect.sector}
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="text-slate-200 font-medium">
                            {prospect.contacto}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {prospect.cargo}
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-200 font-semibold border border-slate-700">
                            {prospect.objecionId}: {prospect.objecionNombre}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2 py-0.5 rounded-md font-bold ${
                              prospect.ramaIFELSE === 'Rama A'
                                ? 'bg-amber-500/15 text-amber-300'
                                : prospect.ramaIFELSE === 'Rama B'
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : 'bg-sky-500/15 text-sky-300'
                            }`}
                          >
                            {prospect.ramaIFELSE}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-extrabold text-white">
                          {formatUSD(prospect.valorUSD)}
                        </td>
                        <td className="py-3 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => setActiveProspectModal(prospect)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-colors cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            Ver Estrategia IA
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

        {/* ================================================================= */}
        {/* PESTAÑA 2: PROYECCIÓN & SIMULADOR ROI                             */}
        {/* ================================================================= */}
        {activeTab === 'proyeccion' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Gráfico Comparativo Trimestral As-Is vs Con IA + Carga CRM */}
              <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
                <div className="mb-5">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    Proyección Comercial Trimestral (T1 – T4)
                  </span>
                  <h2 className="text-base font-bold text-white mt-2">
                    Ingresos B2B (As-Is vs. Con IA) y Carga Administrativa CRM
                  </h2>
                  <p className="text-xs text-slate-400">
                    Reducir la carga administrativa del CRM (&gt;40% → &lt;15%)
                    acelera el canal B2B ($33.6M base)
                  </p>
                </div>

                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                      data={quarterlyChartData}
                      margin={{ top: 10, right: 15, left: 0, bottom: 5 }}
                    >
                      <defs>
                        <linearGradient id="gradIA" x1="0" y1="0" x2="0" y2="1">
                          <stop
                            offset="5%"
                            stopColor="#10b981"
                            stopOpacity={0.35}
                          />
                          <stop
                            offset="95%"
                            stopColor="#10b981"
                            stopOpacity={0.02}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis
                        dataKey="trimestre"
                        stroke="#cbd5e1"
                        fontSize={12}
                      />
                      <YAxis
                        yAxisId="left"
                        stroke="#94a3b8"
                        fontSize={11}
                        tickFormatter={(v: number) => formatUSD(v, true)}
                      />
                      <YAxis
                        yAxisId="right"
                        orientation="right"
                        stroke="#f59e0b"
                        fontSize={11}
                        tickFormatter={(v: number) => `${v}%`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderColor: '#334155',
                          borderRadius: '12px',
                          fontSize: '12px',
                        }}
                        formatter={(val, name) => {
                          const num = Number(
                            Array.isArray(val) ? val[0] : val ?? 0
                          );
                          const label = String(name ?? '');
                          return [
                            label.includes('Carga')
                              ? `${num}%`
                              : formatUSD(num),
                            label,
                          ];
                        }}
                      />
                      <Legend
                        wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                      />
                      <Area
                        yAxisId="left"
                        type="monotone"
                        dataKey="ingresosB2B_IA"
                        name="Ingresos B2B Con Copiloto IA"
                        stroke="#10b981"
                        strokeWidth={3}
                        fill="url(#gradIA)"
                      />
                      <Bar
                        yAxisId="left"
                        dataKey="ingresosB2B_AsIs"
                        name="Ingresos B2B As-Is (Manual)"
                        fill="#475569"
                        radius={[4, 4, 0, 0]}
                        barSize={28}
                      />
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="cargaCRM_AsIs"
                        name="Carga Admin CRM As-Is (%)"
                        stroke="#f43f5e"
                        strokeWidth={2}
                        strokeDasharray="4 4"
                      />
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="cargaCRM_IA"
                        name="Carga Admin CRM Con IA (%)"
                        stroke="#f59e0b"
                        strokeWidth={3}
                        dot={{ r: 5 }}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Simulador Interactivo con Sliders Tipados */}
              <div className="lg:col-span-5 bg-slate-900 border border-amber-500/40 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-amber-400 mb-2">
                    <Sliders className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Simulador Ejecutivo de Sensibilidad
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white">
                    Calibración de Impacto Comercial (Ruta 1)
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Ajusta los parámetros operativos para proyectar horas
                    liberadas, ahorro OPEX e ingresos incrementales:
                  </p>

                  <div className="space-y-4 mt-5 bg-slate-950 p-4 rounded-xl border border-slate-800">
                    {/* Slider 1 */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-slate-300">
                          Reducción carga admin CRM/correos:
                        </span>
                        <span className="text-emerald-400 font-bold">
                          -{simCrmReductionPct} p.p. (40% →{' '}
                          {40 - simCrmReductionPct}%)
                        </span>
                      </div>
                      <input
                        type="range"
                        min={15}
                        max={32}
                        step={1}
                        value={simCrmReductionPct}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setSimCrmReductionPct(Number(e.target.value))
                        }
                        className="w-full accent-emerald-500 cursor-pointer"
                      />
                    </div>

                    {/* Slider 2 */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-slate-300">
                          Incremento (Lift) tasa conversión B2B:
                        </span>
                        <span className="text-amber-400 font-bold">
                          +{simCloseLiftPct}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={35}
                        step={1}
                        value={simCloseLiftPct}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setSimCloseLiftPct(Number(e.target.value))
                        }
                        className="w-full accent-amber-500 cursor-pointer"
                      />
                    </div>

                    {/* Slider 3 */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-slate-300">
                          Perfiles comerciales B2B activos:
                        </span>
                        <span className="text-sky-400 font-bold">
                          {simRepsCount} ejecutivos
                        </span>
                      </div>
                      <input
                        type="range"
                        min={12}
                        max={40}
                        step={2}
                        value={simRepsCount}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setSimRepsCount(Number(e.target.value))
                        }
                        className="w-full accent-sky-500 cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Resultados calculados en vivo */}
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="text-[11px] text-slate-400 block">
                        Horas Liberadas / Año
                      </span>
                      <span className="text-xl font-extrabold text-white mt-1 block">
                        {simulatorResults.totalAnnualHoursSaved.toLocaleString(
                          'en-US'
                        )}{' '}
                        h
                      </span>
                    </div>
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="text-[11px] text-slate-400 block">
                        Ahorro OPEX Directo
                      </span>
                      <span className="text-xl font-extrabold text-emerald-400 mt-1 block">
                        {formatUSD(simulatorResults.directProductivitySavings)}
                      </span>
                    </div>
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="text-[11px] text-slate-400 block">
                        Ingresos B2B Extra / Año
                      </span>
                      <span className="text-xl font-extrabold text-amber-400 mt-1 block">
                        +
                        {formatUSD(
                          simulatorResults.incrementalB2BRevenue,
                          true
                        )}
                      </span>
                    </div>
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="text-[11px] text-slate-400 block">
                        Payback Estimado
                      </span>
                      <span className="text-xl font-extrabold text-sky-400 mt-1 block">
                        ~{simulatorResults.paybackDays} días
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
                  <span>Portafolio Consolidado Ruta 0 (Año 1):</span>
                  <span className="font-bold text-emerald-400">
                    USD 2,038,100 (ROI 2,617%)
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* PESTAÑA 3: COPILOTO ROLEPLAY & GOBERNANZA                         */}
        {/* ================================================================= */}
        {activeTab === 'gobernanza' && (
          <div className="space-y-6">
            {/* Flujo IF/ELSE de 14 días (4 toques) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-amber-500/15 text-amber-400 border border-amber-500/30">
                    Etapa 2 · Automatización Inteligente de Nutrición
                  </span>
                  <h2 className="text-base font-bold text-white mt-2">
                    Motor de Nutrición Condicional IF / ELSE (Secuencia de 14
                    Días — 4 Toques)
                  </h2>
                </div>
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4" /> Aprobación humana
                  obligatoria antes de cada envío
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  {
                    day: 'DÍA 1 · TOQUE 1',
                    title: 'Diagnóstico TCO & Valor',
                    desc: 'Envío de cálculo personalizado de TCO a 5 años (<$1.90/día) o disponibilidad en CD Santa Catarina según rama IF/ELSE.',
                    border: 'border-t-amber-500',
                  },
                  {
                    day: 'DÍA 4 · TOQUE 2 (IF ABIERTO)',
                    title: 'Palanca Financiera / Piloto',
                    desc: 'Si abrió sin responder: activa propuesta de pago 30/60/90 días o Piloto Gratuito de 2 puestos por 15 días.',
                    border: 'border-t-emerald-500',
                  },
                  {
                    day: 'DÍA 9 · TOQUE 3 (ELSE IF)',
                    title: 'Ángulo Regulatorio NR-17',
                    desc: 'Si no hubo apertura: cambia enfoque hacia cumplimiento legal NR-17 / Laudo ABERGO dirigido a EHS y RR. HH.',
                    border: 'border-t-sky-500',
                  },
                  {
                    day: 'DÍA 14 · TOQUE 4 (HITL)',
                    title: 'Escalamiento Ejecutivo',
                    desc: 'Alerta prioritaria en CRM al Gerente de Cuentas con resumen ejecutivo para llamada directa de cierre.',
                    border: 'border-t-purple-500',
                  },
                ].map((step) => (
                  <div
                    key={step.day}
                    className={`bg-slate-950 border border-slate-800 border-t-4 ${step.border} rounded-xl p-4`}
                  >
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1.5">
                      {step.day}
                    </span>
                    <h3 className="text-sm font-bold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Reglas Comerciales + Gobernanza Ética y Legal */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Truck className="w-5 h-5 text-amber-400" />
                  Políticas Oficiales Integradas al Copiloto
                </h3>
                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">
                        Flete CIF Gratuito (&gt;USD 35,000):
                      </strong>
                      <span className="text-slate-300 block text-xs mt-0.5">
                        Bonificado para capitales de Sur y Sudeste; stock
                        regulador en CD Santa Catarina (5–8 días útiles).
                      </span>
                    </div>
                  </div>
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">
                        Personalización Sin Costo (&gt;30 puestos):
                      </strong>
                      <span className="text-slate-300 block text-xs mt-0.5">
                        Tejidos mesh y tableros FSC personalizados (+5 días
                        hábiles), muestras físicas en 48h y biblioteca BIM/Revit
                        gratuita.
                      </span>
                    </div>
                  </div>
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">
                        Facturación Corporativa 30/60/90 Días:
                      </strong>
                      <span className="text-slate-300 block text-xs mt-0.5">
                        Disponible vía boleto bancario previa validación de CNPJ
                        activo (&gt;2 años) y aprobación crediticia.
                      </span>
                    </div>
                  </div>
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">
                        Blindaje Técnico NR-17 / ABERGO / ANSI-BIFMA X5.1:
                      </strong>
                      <span className="text-slate-300 block text-xs mt-0.5">
                        Toda venta B2B incluye Informe Ergonómico
                        Individualizado en PDF firmado por especialista
                        acreditado.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-sky-500/30 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-sky-400" />
                    Gobernanza Responsable &amp; Simulador Roleplay
                  </h3>
                  <div className="space-y-3 text-xs">
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="font-bold text-sky-400 block mb-1">
                        Cumplimiento Legal Regional (Perú y Chile)
                      </span>
                      <p className="text-slate-300 leading-relaxed">
                        Operación alineada a la{' '}
                        <strong>
                          Ley N° 31814 de Perú (D.S. 115-2025-PCM)
                        </strong>{' '}
                        y la <strong>Ley N° 21.719 de Chile</strong>: protección
                        estricta de datos de prospectos, prohibición de subir
                        CNPJ o listas de precios a LLMs públicos sin
                        anonimización y trazabilidad auditable.
                      </p>
                    </div>
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      <span className="font-bold text-amber-400 block mb-1">
                        Supervisión Human-in-the-Loop (HITL) Obligatoria
                      </span>
                      <p className="text-slate-300 leading-relaxed">
                        El Copiloto redacta correos y calcula TCO, pero el{' '}
                        <strong>Ejecutivo de Cuenta</strong> valida cada mensaje
                        antes del envío y <strong>Finanzas</strong> aprueba
                        cualquier excepción de plazo (30/60/90 días) o
                        descuento.
                      </p>
                    </div>
                    <div className="bg-amber-500/10 p-3.5 rounded-xl border border-amber-500/30">
                      <span className="font-bold text-amber-300 block mb-1">
                        Entrenamiento Activo: Simulador Roleplay B2B
                      </span>
                      <p className="text-slate-200 leading-relaxed">
                        Incluye escenario interactivo con{' '}
                        <em>
                          Carlos Eduardo Prado (LogiMax Transportes — $65,880)
                        </em>{' '}
                        y rúbrica automática bajo el comando{' '}
                        <code className="bg-slate-900 px-1.5 py-0.5 rounded text-amber-400 font-bold">
                          EVALUAR
                        </code>{' '}
                        para entrenar defensa de margen.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* =================================================================== */}
      {/* MODAL INTERACTIVO POR PROSPECTO DEL CRM                             */}
      {/* =================================================================== */}
      {activeProspectModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-400">
                    {activeProspectModal.id}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    {activeProspectModal.sector} ·{' '}
                    {activeProspectModal.estadoCRM}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mt-1">
                  {activeProspectModal.empresa}
                </h3>
                <p className="text-xs text-slate-400">
                  Contacto:{' '}
                  <strong className="text-slate-200">
                    {activeProspectModal.contacto}
                  </strong>{' '}
                  ({activeProspectModal.cargo}) · {activeProspectModal.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProspectModal(null)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block">Valor Cotizado</span>
                <span className="text-base font-extrabold text-amber-400 mt-0.5 block">
                  {formatUSD(activeProspectModal.valorUSD)}
                </span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block">
                  Objeción Registrada
                </span>
                <span className="text-sm font-bold text-white mt-0.5 block">
                  {activeProspectModal.objecionId}:{' '}
                  {activeProspectModal.objecionNombre}
                </span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block">
                  TCO Estimado (5 años)
                </span>
                <span className="text-base font-extrabold text-emerald-400 mt-0.5 block">
                  {activeProspectModal.tcoDiario}
                </span>
              </div>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs space-y-1.5">
              <span className="font-bold text-slate-300 block">
                Portafolio Cotizado &amp; Dolor CRM:
              </span>
              <p className="text-amber-300 font-medium">
                {activeProspectModal.productos}
              </p>
              <p className="text-slate-400">
                {activeProspectModal.dolorPrincipal}
              </p>
            </div>

            <div className="bg-emerald-950/25 border border-emerald-500/30 p-3.5 rounded-xl text-xs">
              <span className="font-bold text-emerald-400 uppercase block mb-1">
                Estrategia Consultiva Recomendada (
                {activeProspectModal.ramaIFELSE}):
              </span>
              <p className="text-slate-200 leading-relaxed">
                {activeProspectModal.argumentoTaranis}
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-700 p-4 rounded-xl text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sky-400 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> Borrador de Correo
                  Hiperpersonalizado (HITL):
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold">
                  Requiere validación ejecutiva
                </span>
              </div>
              <p className="text-slate-300 whitespace-pre-line leading-relaxed font-sans pt-1">
                {activeProspectModal.borradorCorreoHITL}
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setActiveProspectModal(null)}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
              >
                Cerrar Vista Consultiva
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* FOOTER DE TRAZABILIDAD                                              */}
      {/* =================================================================== */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-8 py-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-500" />
          <span>
            Gobernanza IA: Ley 31814 (Perú) · Ley 21.719 (Chile) · Control
            Human-in-the-Loop Obligatorio
          </span>
        </div>
        <div>
          Taranis Black · Executive Revenue &amp; B2B AI Command Center (Ruta 1
          TypeScript) · Hugo Velarde
        </div>
      </footer>
    </div>
  );
}
