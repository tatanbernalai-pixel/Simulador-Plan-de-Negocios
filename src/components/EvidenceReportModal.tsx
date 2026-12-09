import React from 'react';
import {
  AIFinancialDiagnosis,
  CalculatedFinancials,
  FinancialModelInputs,
} from '../types/financial';
import { X, Printer, Award, FileText } from 'lucide-react';
import { formatCurrency, formatNumber } from '../utils/financialCalculations';
import { SenaLogo } from './SenaLogo';

interface EvidenceReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  inputs: FinancialModelInputs;
  calculations: CalculatedFinancials;
  diagnosis: AIFinancialDiagnosis | null;
}

const INVESTMENT_CATEGORY_LABELS: Record<string, string> = {
  equipo: 'Equipo',
  maquinaria: 'Maquinaria',
  software: 'Software',
  adecuaciones: 'Adecuaciones',
  capital_trabajo: 'Capital de Trabajo',
  otro: 'Otro',
};

const OPEX_CATEGORY_LABELS: Record<string, string> = {
  nomina: 'Nómina',
  arriendo: 'Arriendo',
  servicios: 'Servicios Públicos',
  marketing: 'Marketing / Ventas',
  mantenimiento: 'Mantenimiento',
  cloud_software: 'Cloud / Software',
  imprevistos: 'Imprevistos',
  otro: 'Otro',
};

export const EvidenceReportModal: React.FC<EvidenceReportModalProps> = ({
  isOpen,
  onClose,
  inputs,
  calculations,
  diagnosis,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date().toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const validTeamMembers = (inputs.student.teamMembers || []).filter(
    (m) => m.fullName.trim() || m.documentNumber.trim()
  );

  const teamNamesInline =
    validTeamMembers.length > 0
      ? validTeamMembers
          .map((m) => m.fullName.trim())
          .filter(Boolean)
          .join(' - ')
      : inputs.student.studentName || 'Aprendiz responsable';

  const totalFunding =
    inputs.equityContribution +
    inputs.grantFunding +
    (inputs.loan.hasLoan ? inputs.loan.loanAmount : 0);

  return (
    <div className="print-modal-backdrop fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="print-modal-dialog bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Modal Top Bar (Hidden in Print) */}
        <div className="no-print p-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 text-xs font-bold">
            <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Vista Previa de Informe Formal - Evidencia de Aprendizaje</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Printer className="w-4 h-4" /> Imprimir / Guardar como PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista previa"
              className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body (Always crisp white paper style for legible multi-page PDF) */}
        <div className="print-modal-body p-6 sm:p-10 overflow-y-auto space-y-6 text-slate-900 bg-white text-xs">
          {/* Institutional Academic Header */}
          <div className="border-b-2 border-slate-900 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print-avoid-break">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center p-2 shrink-0">
                <SenaLogo className="w-full h-full text-white" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                  SERVICIO NACIONAL DE APRENDIZAJE SENA · INFORME DE EVIDENCIA FINANCIERA
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  {inputs.student.projectName || 'Plan de Negocio Tecnológico'}
                </h1>
                <p className="text-xs text-slate-600 font-medium mt-0.5">
                  {inputs.student.programName || 'Programa de Formación Tecnológica'}
                </p>
              </div>
            </div>
            <div className="text-left sm:text-right text-[11px] space-y-0.5 text-slate-600 font-mono shrink-0">
              <div><strong>Centro:</strong> {inputs.student.centerName || 'Centro SENA'}</div>
              <div><strong>Ciudad:</strong> {inputs.student.city || 'Colombia'}</div>
              <div><strong>Fecha de Emisión:</strong> {currentDate}</div>
            </div>
          </div>

          {/* Student & Instructor Data Box */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 print-avoid-break">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <span className="text-[10px] text-slate-500 font-bold block uppercase">Ficha / Programa</span>
                <span className="font-semibold text-slate-900">
                  {inputs.student.programName || 'Programa Tecnológico'} ({inputs.student.studentId || 'N/A'})
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-bold block uppercase">Instructor Asignado</span>
                <span className="font-semibold text-slate-900">{inputs.student.instructorName || 'Instructor'}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-bold block uppercase">Sector Económico</span>
                <span className="capitalize font-semibold text-slate-900">{inputs.student.sector || 'General'}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200">
              <span className="text-[10px] text-slate-500 font-bold block uppercase mb-1.5">
                Aprendices Integrantes del Proyecto
              </span>
              {validTeamMembers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {validTeamMembers.map((m, i) => (
                    <div
                      key={m.id || i}
                      className="p-2 bg-white rounded border border-slate-200 font-mono text-[11px] text-slate-800"
                    >
                      <strong>{i + 1}. {m.fullName || 'Sin nombre'}</strong> - Doc: {m.documentNumber || 'No registrado'}
                    </div>
                  ))}
                </div>
              ) : (
                <span className="font-semibold text-slate-900">{inputs.student.studentName || 'No registrado'}</span>
              )}
            </div>
          </div>

          {/* 1. Executive Summary & Macroeconomic Parameters */}
          <div className="space-y-3 print-avoid-break">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1">
              1. Resumen de Viabilidad y Parámetros del Modelo
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 block font-sans">Valor Actual Neto (VAN)</span>
                <span className={`font-bold text-sm ${calculations.npv > 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                  {formatCurrency(calculations.npv)}
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 block font-sans">TIR vs WACC</span>
                <span className="font-bold text-sm text-slate-900">
                  {calculations.irr !== null ? `${calculations.irr}%` : 'N/A'}{' '}
                  <span className="text-[10px] text-slate-500">({inputs.parameters.discountRatePercent}%)</span>
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 block font-sans">Punto Equilibrio/Mes</span>
                <span className="font-bold text-sm text-slate-900">
                  {formatNumber(calculations.breakEven.monthlyBreakEvenUnits)} uds
                </span>
                <span className="text-[10px] text-slate-500 block">
                  {formatCurrency(calculations.breakEven.monthlyBreakEvenRevenue)}/mes
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 block font-sans">Payback Estimado</span>
                <span className="font-bold text-sm text-slate-900">{calculations.paybackMonths} meses</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-[11px]">
              <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 block font-sans">Ingreso Prom. Mes (Año 1)</span>
                <strong className="text-slate-900">{formatCurrency(calculations.monthlyRevenueYear1Avg)}</strong>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 block font-sans">OPEX Fijo Mensual</span>
                <strong className="text-slate-900">{formatCurrency(calculations.monthlyFixedCostsTotal)}</strong>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 block font-sans">Inflación Anual (Años 2-5)</span>
                <strong className="text-slate-900">{inputs.parameters.inflationRatePercent}%</strong>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 block font-sans">Impuesto de Renta</span>
                <strong className="text-slate-900">{inputs.parameters.taxRatePercent}%</strong>
              </div>
            </div>
          </div>

          {/* 2. Products & Services Portfolio */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1">
              2. Portafolio de Productos / Servicios y Supuestos Comerciales
            </h2>
            <div className="overflow-x-auto print:overflow-visible border border-slate-200 rounded-lg">
              <table className="w-full text-left text-[11px]">
                <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-2">Producto / Servicio</th>
                    <th className="p-2 text-right">Precio Unit.</th>
                    <th className="p-2 text-right">Costo Var. Unit.</th>
                    <th className="p-2 text-right">Margen Unit.</th>
                    <th className="p-2 text-right">Unidades Mes 1</th>
                    <th className="p-2 text-right">Crec. Mensual Año 1</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {inputs.products.length > 0 ? (
                    inputs.products.map((prod) => {
                      const unitMargin = prod.unitPrice - prod.unitVariableCost;
                      const marginPct = prod.unitPrice > 0 ? Math.round((unitMargin / prod.unitPrice) * 1000) / 10 : 0;
                      return (
                        <tr key={prod.id}>
                          <td className="p-2 font-sans font-medium text-slate-900">{prod.name || 'Producto'}</td>
                          <td className="p-2 text-right">{formatCurrency(prod.unitPrice)}</td>
                          <td className="p-2 text-right text-slate-600">{formatCurrency(prod.unitVariableCost)}</td>
                          <td className="p-2 text-right text-emerald-700 font-semibold">
                            {formatCurrency(unitMargin)} ({marginPct}%)
                          </td>
                          <td className="p-2 text-right">{formatNumber(prod.initialMonthlySalesUnits)}</td>
                          <td className="p-2 text-right">{prod.monthlyGrowthRatePercent}%</td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="p-3 text-center font-sans text-slate-500">
                        No se han registrado productos o servicios.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. Initial Investment & Funding Breakdown */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1">
              3. Estructura de Inversión (CAPEX) y Fuentes de Financiación
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2">Activo / Inversión</th>
                      <th className="p-2">Categoría</th>
                      <th className="p-2 text-right">Vida Útil</th>
                      <th className="p-2 text-right">Valor ($)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {inputs.investments.map((inv) => (
                      <tr key={inv.id}>
                        <td className="p-2 font-sans">{inv.name || 'Activo'}</td>
                        <td className="p-2 font-sans text-slate-500">
                          {INVESTMENT_CATEGORY_LABELS[inv.category] || inv.category}
                        </td>
                        <td className="p-2 text-right text-slate-500">{inv.usefulLifeYears} años</td>
                        <td className="p-2 text-right">{formatCurrency(inv.amount)}</td>
                      </tr>
                    ))}
                    <tr className="font-bold bg-slate-50">
                      <td colSpan={3} className="p-2 font-sans">TOTAL INVERSIÓN (CAPEX)</td>
                      <td className="p-2 text-right text-emerald-700">{formatCurrency(calculations.totalInitialInvestment)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2">Fuente de Financiación</th>
                      <th className="p-2 text-right">Monto ($)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    <tr>
                      <td className="p-2 font-sans">Aporte Propio / Socios</td>
                      <td className="p-2 text-right">{formatCurrency(inputs.equityContribution)}</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-sans">Subsidio / Fondo Emprender</td>
                      <td className="p-2 text-right">{formatCurrency(inputs.grantFunding)}</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-sans">
                        Crédito Bancario{' '}
                        {inputs.loan.hasLoan
                          ? `(${inputs.loan.annualInterestRatePercent}% EA · ${inputs.loan.termMonths} meses)`
                          : '(Sin crédito)'}
                      </td>
                      <td className="p-2 text-right">
                        {formatCurrency(inputs.loan.hasLoan ? inputs.loan.loanAmount : 0)}
                      </td>
                    </tr>
                    <tr className="font-bold bg-slate-50">
                      <td className="p-2 font-sans">TOTAL FINANCIACIÓN</td>
                      <td className="p-2 text-right text-emerald-700">{formatCurrency(totalFunding)}</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-sans text-slate-500">Depreciación Anual Estimada</td>
                      <td className="p-2 text-right text-slate-600">
                        {formatCurrency(calculations.totalDepreciationYearly)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 4. Operating Expenses (OPEX) */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1">
              4. Gastos Operacionales Fijos Mensuales (OPEX)
            </h2>
            <div className="overflow-x-auto print:overflow-visible border border-slate-200 rounded-lg">
              <table className="w-full text-left text-[11px]">
                <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-2">Concepto del Gasto</th>
                    <th className="p-2">Categoría</th>
                    <th className="p-2 text-right">Costo Mensual</th>
                    <th className="p-2 text-right">Costo Anual (Año 1)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {inputs.operatingExpenses.length > 0 ? (
                    inputs.operatingExpenses.map((exp) => (
                      <tr key={exp.id}>
                        <td className="p-2 font-sans">{exp.name || 'Gasto operativo'}</td>
                        <td className="p-2 font-sans text-slate-500">
                          {OPEX_CATEGORY_LABELS[exp.category] || exp.category}
                        </td>
                        <td className="p-2 text-right">{formatCurrency(exp.monthlyCost)}</td>
                        <td className="p-2 text-right text-slate-600">{formatCurrency(exp.monthlyCost * 12)}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="p-3 text-center font-sans text-slate-500">
                        No se han registrado gastos operacionales fijos.
                      </td>
                    </tr>
                  )}
                  <tr className="font-bold bg-slate-50">
                    <td colSpan={2} className="p-2 font-sans">TOTAL OPEX FIJO</td>
                    <td className="p-2 text-right text-slate-900">{formatCurrency(calculations.monthlyFixedCostsTotal)}</td>
                    <td className="p-2 text-right text-emerald-700">
                      {formatCurrency(calculations.monthlyFixedCostsTotal * 12)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 5. Proyección a 5 Años: P&L, Flujo de Caja y Flujo Mensual Año 1 */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1">
              5. Estados Financieros Proyectados (Años 1 a 5)
            </h2>

            {/* 5.1 P&L */}
            <div className="overflow-x-auto print:overflow-visible border border-slate-200 rounded-lg">
              <table className="w-full text-left font-mono text-[11px]">
                <thead className="bg-slate-100 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-2 font-sans">5.1 Estado de Resultados (P&amp;L)</th>
                    {calculations.annualProjections.map((p) => (
                      <th key={p.year} className="p-2 text-right">Año {p.year}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="font-bold">
                    <td className="p-2 font-sans">Ingresos Operacionales (Ventas)</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right text-emerald-700">{formatCurrency(p.revenue)}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-2 font-sans text-slate-600">(-) Costos Variables</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right text-slate-600">({formatCurrency(p.variableCosts)})</td>
                    ))}
                  </tr>
                  <tr className="bg-emerald-50 font-semibold">
                    <td className="p-2 font-sans">(=) Margen Bruto</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right">
                        {formatCurrency(p.grossMargin)} <span className="text-[10px] text-slate-500">({p.grossMarginPercent}%)</span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-2 font-sans text-slate-600">(-) Gastos Operacionales (OPEX)</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right text-slate-600">({formatCurrency(p.operatingExpenses)})</td>
                    ))}
                  </tr>
                  <tr className="bg-slate-50 font-bold">
                    <td className="p-2 font-sans">(=) EBITDA</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right text-blue-700">{formatCurrency(p.ebitda)}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-2 font-sans text-slate-600">(-) Depreciación</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right text-slate-500">({formatCurrency(p.depreciation)})</td>
                    ))}
                  </tr>
                  <tr className="font-semibold">
                    <td className="p-2 font-sans">(=) EBIT (Utilidad Operativa)</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right">{formatCurrency(p.ebit)}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-2 font-sans text-slate-600">(-) Intereses Financieros</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right text-slate-500">({formatCurrency(p.interestPaid)})</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-2 font-sans">(=) Utilidad Antes de Impuestos (EBT)</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right">{formatCurrency(p.ebt)}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-2 font-sans text-slate-600">(-) Impuesto a la Renta ({inputs.parameters.taxRatePercent}%)</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right text-red-600">({formatCurrency(p.taxPaid)})</td>
                    ))}
                  </tr>
                  <tr className="bg-slate-900 text-white font-bold">
                    <td className="p-2 font-sans">(=) UTILIDAD NETA</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right text-emerald-400">{formatCurrency(p.netIncome)}</td>
                    ))}
                  </tr>
                  <tr className="bg-slate-800 text-slate-200 font-semibold">
                    <td className="p-2 font-sans">Margen Neto %</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right text-emerald-300">{p.netMarginPercent}%</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 5.2 Flujo de Caja Libre */}
            <div className="overflow-x-auto print:overflow-visible border border-slate-200 rounded-lg">
              <table className="w-full text-left font-mono text-[11px]">
                <thead className="bg-slate-100 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-2 font-sans">5.2 Flujo de Caja Libre Proyectado</th>
                    {calculations.annualProjections.map((p) => (
                      <th key={p.year} className="p-2 text-right">Año {p.year}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-2 font-sans">Utilidad Neta del Periodo</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right font-semibold">{formatCurrency(p.netIncome)}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-2 font-sans text-slate-600">(+) Depreciación (No desembolsable)</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right text-emerald-700">+{formatCurrency(p.depreciation)}</td>
                    ))}
                  </tr>
                  <tr className="bg-slate-50 font-semibold">
                    <td className="p-2 font-sans">(=) Flujo de Caja Operativo</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right">{formatCurrency(p.operatingCashFlow)}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-2 font-sans text-slate-600">(-) Amortización Principal Deuda</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right text-red-600">({formatCurrency(p.principalPaid)})</td>
                    ))}
                  </tr>
                  <tr className="bg-emerald-50 font-bold">
                    <td className="p-2 font-sans">(=) FLUJO DE CAJA LIBRE</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className="p-2 text-right text-emerald-700">{formatCurrency(p.freeCashFlow)}</td>
                    ))}
                  </tr>
                  <tr className="bg-slate-900 text-white font-bold">
                    <td className="p-2 font-sans">(=) SALDO ACUMULADO DE CAJA</td>
                    {calculations.annualProjections.map((p) => (
                      <td key={p.year} className={`p-2 text-right ${p.accumulatedCashFlow >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                        {formatCurrency(p.accumulatedCashFlow)}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 5.3 Flujo Mensual Año 1 */}
            <div className="print-avoid-break space-y-1.5">
              <div className="text-[11px] font-bold text-slate-700">
                5.3 Flujo de Caja Operativo Mensual - Año 1 (Meses 1 a 12)
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 font-mono text-[10px]">
                {calculations.monthlyYear1CashFlow.map((cf, idx) => (
                  <div key={idx} className="p-2 rounded border border-slate-200 bg-slate-50">
                    <span className="block font-sans text-slate-500 font-semibold">Mes {idx + 1}</span>
                    <strong className={cf >= 0 ? 'text-emerald-700' : 'text-red-600'}>
                      {formatCurrency(cf)}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 6. Sensitivity Analysis */}
          <div className="space-y-2 print-avoid-break">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1">
              6. Análisis de Sensibilidad (3 Escenarios)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
              {[
                {
                  key: 'pessimistic',
                  title: 'Escenario Pesimista',
                  desc: 'Ventas -20% · Costos +10%',
                  data: calculations.sensitivity.pessimistic,
                  tone: 'border-red-200 bg-red-50/50',
                },
                {
                  key: 'base',
                  title: 'Escenario Base',
                  desc: 'Condiciones proyectadas',
                  data: calculations.sensitivity.base,
                  tone: 'border-blue-200 bg-blue-50/50',
                },
                {
                  key: 'optimistic',
                  title: 'Escenario Optimista',
                  desc: 'Ventas +20% · Costos -5%',
                  data: calculations.sensitivity.optimistic,
                  tone: 'border-emerald-200 bg-emerald-50/50',
                },
              ].map((sc) => (
                <div key={sc.key} className={`p-3 rounded-lg border ${sc.tone} space-y-1.5`}>
                  <div>
                    <div className="font-bold text-slate-900">{sc.title}</div>
                    <div className="text-[10px] text-slate-500">{sc.desc}</div>
                  </div>
                  <div className="font-mono space-y-0.5 pt-1 border-t border-slate-200/80">
                    <div className="flex justify-between">
                      <span className="font-sans text-slate-600">VAN:</span>
                      <strong className={sc.data.npv >= 0 ? 'text-emerald-700' : 'text-red-600'}>
                        {formatCurrency(sc.data.npv)}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-sans text-slate-600">TIR:</span>
                      <strong>{sc.data.irr !== null ? `${sc.data.irr}%` : 'N/A'}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-sans text-slate-600">Payback:</span>
                      <strong>{sc.data.paybackMonths} meses</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 7. Complete AI Evaluator Diagnosis (if generated) */}
          {diagnosis && (
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-600" />
                7. Dictamen del Evaluador Financiero IA (Puntaje: {diagnosis.viabilityScore}/100)
              </h2>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 print-avoid-break">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold text-slate-900">Veredicto: {diagnosis.verdictLabel}</p>
                  <div className="flex flex-wrap gap-2 text-[10px] font-semibold">
                    <span className="px-2 py-0.5 rounded bg-white border border-slate-200">
                      Fondo Emprender: {diagnosis.fundingSuitability?.fondoEmprenderReady ? 'Apto' : 'Ajustar'}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white border border-slate-200">
                      Crédito Bancario: {diagnosis.fundingSuitability?.bankCreditReady ? 'Apto' : 'No apto'}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white border border-slate-200">
                      Inversionistas: {diagnosis.fundingSuitability?.investorReady ? 'Apto' : 'En desarrollo'}
                    </span>
                  </div>
                </div>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                  {diagnosis.executiveSummary}
                </p>
                {diagnosis.fundingSuitability?.comments && (
                  <p className="text-[11px] text-slate-600 pt-2 border-t border-slate-200">
                    <strong>Observación de Financiación:</strong> {diagnosis.fundingSuitability.comments}
                  </p>
                )}
              </div>

              {/* SWOT 4 quadrants */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] print-avoid-break">
                <div className="p-3 rounded-lg border border-emerald-200 bg-emerald-50/40 space-y-1">
                  <div className="font-bold text-emerald-900 uppercase text-[10px]">Fortalezas</div>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-700">
                    {(diagnosis.swotAnalysis?.strengths || []).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-3 rounded-lg border border-amber-200 bg-amber-50/40 space-y-1">
                  <div className="font-bold text-amber-900 uppercase text-[10px]">Debilidades</div>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-700">
                    {(diagnosis.swotAnalysis?.weaknesses || []).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-3 rounded-lg border border-blue-200 bg-blue-50/40 space-y-1">
                  <div className="font-bold text-blue-900 uppercase text-[10px]">Oportunidades</div>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-700">
                    {(diagnosis.swotAnalysis?.opportunities || []).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-3 rounded-lg border border-red-200 bg-red-50/40 space-y-1">
                  <div className="font-bold text-red-900 uppercase text-[10px]">Amenazas / Riesgos</div>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-700">
                    {(diagnosis.swotAnalysis?.threats || []).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Costing & Recommendations */}
              {(diagnosis.recommendations?.length > 0 || diagnosis.costingAndPricingFeedback?.marginObservations) && (
                <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-2 text-[11px] print-avoid-break">
                  {diagnosis.costingAndPricingFeedback?.pricingRating && (
                    <div>
                      <strong>Valoración de Precios y Costos:</strong>{' '}
                      {diagnosis.costingAndPricingFeedback.pricingRating}
                      {diagnosis.costingAndPricingFeedback.marginObservations
                        ? ` — ${diagnosis.costingAndPricingFeedback.marginObservations}`
                        : ''}
                    </div>
                  )}
                  {diagnosis.recommendations?.length > 0 && (
                    <div>
                      <strong className="block mb-1">Recomendaciones de Mejora:</strong>
                      <ol className="list-decimal list-inside space-y-0.5 text-slate-700">
                        {diagnosis.recommendations.map((rec, i) => (
                          <li key={i}>{rec}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 8. Sign-off and Evaluation Signatures */}
          <div className="pt-8 border-t border-slate-300 grid grid-cols-2 gap-12 text-center print-avoid-break">
            <div className="space-y-8">
              <div className="border-b border-slate-400 w-3/4 mx-auto"></div>
              <div>
                <span className="font-bold block text-slate-900">{teamNamesInline}</span>
                <span className="text-[10px] text-slate-500">Firma del Aprendiz / Equipo Responsable</span>
              </div>
            </div>

            <div className="space-y-8">
              <div className="border-b border-slate-400 w-3/4 mx-auto"></div>
              <div>
                <span className="font-bold block text-slate-900">
                  {inputs.student.instructorName || 'Instructor Asignado'}
                </span>
                <span className="text-[10px] text-slate-500">Visto Bueno Instructor / Jurado SENA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
