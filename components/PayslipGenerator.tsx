'use client'

import React, { useState, useMemo, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Download } from 'lucide-react'
import { calculateKenyaPayroll2026 } from '@/lib/payroll2026'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const fmt = (n: number) =>
  new Intl.NumberFormat('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.max(0, n))

function calcPayslip(basic: number, allowances: number, helb: number, sacco: number, periodMonth: number) {
  const c = calculateKenyaPayroll2026(basic + allowances, { periodMonth })
  const totalDeductions = c.paye + c.nssf + c.shif + c.housing + helb + sacco
  return { ...c, helb, sacco, totalDeductions, net: c.gross - totalDeductions }
}

type Calc = ReturnType<typeof calcPayslip>

// The printable payslip. Rendered once on screen (preview) and once portaled to
// <body> (.print-sheet) as the print target. Explicit black/white so it prints
// correctly on any theme.
function PayslipSheet({
  employer, employee, kraPin, period, basic, allowances, c,
}: {
  employer: string
  employee: string
  kraPin: string
  period: string
  basic: number
  allowances: number
  c: Calc
}) {
  // Force background colours to print (browsers strip them by default).
  const printColor: React.CSSProperties = { WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }
  const sectionLabel: React.CSSProperties = { fontSize: '11px', fontWeight: 700, color: '#F04C40', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }
  const Row = ({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', fontWeight: strong ? 700 : 400 }}>
      <span style={{ color: strong ? '#111' : '#555' }}>{label}</span>
      <span style={{ color: '#111' }}>{value}</span>
    </div>
  )
  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', color: '#111', fontFamily: 'Inter, system-ui, sans-serif', fontSize: '14px' }}>
      {/* Wordmark letterhead + accent bar */}
      <div style={{ textAlign: 'center', marginBottom: '6px' }}>
        <div style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#F04C40' }}>
          PAYE Calculator Kenya
        </div>
      </div>
      <div style={{ height: '3px', background: '#F04C40', borderRadius: '2px', marginBottom: '22px', ...printColor }} />

      {/* Employer + PAYSLIP */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '18px' }}>
        <div>
          <div style={{ fontSize: '22px', fontWeight: 700, lineHeight: 1.2 }}>{employer || 'Employer name'}</div>
          <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>Pay period: {period}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.14em', color: '#aaa', textTransform: 'uppercase' }}>Payslip</div>
          <div style={{ fontSize: '11px', color: '#bbb', marginTop: '2px' }}>payecalculator.co.ke</div>
        </div>
      </div>

      {/* Employee / KRA PIN — only when provided */}
      {(employee || kraPin) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '11px 14px', background: '#fafafa', borderRadius: '8px', marginBottom: '16px', ...printColor }}>
          <div><span style={{ color: '#888' }}>Employee&nbsp;&nbsp;</span><span style={{ fontWeight: 600 }}>{employee || '—'}</span></div>
          <div><span style={{ color: '#888' }}>KRA PIN&nbsp;&nbsp;</span><span style={{ fontWeight: 600, fontFamily: 'monospace' }}>{kraPin || '—'}</span></div>
        </div>
      )}

      {/* Earnings card */}
      <div style={{ background: '#FFF5F2', border: '1px solid #FFD9D3', borderRadius: '10px', padding: '14px 16px', marginBottom: '12px', ...printColor }}>
        <div style={sectionLabel}>Earnings</div>
        <Row label="Basic salary" value={fmt(basic)} />
        {allowances > 0 && <Row label="Allowances" value={fmt(allowances)} />}
        <div style={{ borderTop: '1px solid #FFD9D3', margin: '3px 0' }} />
        <Row label="Gross pay" value={fmt(c.gross)} strong />
      </div>

      {/* Deductions card */}
      <div style={{ background: '#fafafa', border: '1px solid #eee', borderRadius: '10px', padding: '14px 16px', marginBottom: '16px', ...printColor }}>
        <div style={sectionLabel}>Deductions</div>
        <Row label="PAYE (income tax)" value={`− ${fmt(c.paye)}`} />
        <Row label="NSSF" value={`− ${fmt(c.nssf)}`} />
        <Row label="SHIF" value={`− ${fmt(c.shif)}`} />
        <Row label="Housing Levy" value={`− ${fmt(c.housing)}`} />
        {c.helb > 0 && <Row label="HELB" value={`− ${fmt(c.helb)}`} />}
        {c.sacco > 0 && <Row label="SACCO" value={`− ${fmt(c.sacco)}`} />}
        <div style={{ borderTop: '1px solid #eee', margin: '3px 0' }} />
        <Row label="Total deductions" value={`− ${fmt(c.totalDeductions)}`} strong />
      </div>

      {/* Net pay — filled brand box (the hero) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#F04C40', color: '#fff', borderRadius: '10px', padding: '16px 20px', ...printColor }}>
        <span style={{ fontWeight: 700, fontSize: '14px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Net pay (take-home)</span>
        <span style={{ fontWeight: 800, fontSize: '21px' }}>KES {fmt(c.net)}</span>
      </div>

      {/* Footer */}
      <p style={{ fontSize: '10.5px', color: '#999', marginTop: '18px', lineHeight: 1.5 }}>
        Generated on payecalculator.co.ke using 2026 KRA bands and NSSF rates for the selected month, plus SHIF and Housing Levy. This is an estimate, not an official payslip; figures depend on your exact payroll setup.
      </p>
      <div style={{ height: '2px', background: '#FFD9D3', borderRadius: '2px', marginTop: '10px', ...printColor }} />
    </div>
  )
}

const input = 'w-full bg-white border border-[#e5e5e5] rounded-lg px-3 py-2.5 text-[#111] text-sm focus:outline-none focus:border-brand'
const label = 'block text-[12px] font-medium text-[#666] mb-1.5'

export default function PayslipGenerator() {
  const [employer, setEmployer] = useState('')
  const [employee, setEmployee] = useState('')
  const [kraPin, setKraPin] = useState('')
  const [month, setMonth] = useState(11)
  const year = '2026'
  const [basic, setBasic] = useState(100000)
  const [allowances, setAllowances] = useState(0)
  const [helb, setHelb] = useState(0)
  const [sacco, setSacco] = useState(0)

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const c = useMemo(() => calcPayslip(basic, allowances, helb, sacco, month + 1), [basic, allowances, helb, sacco, month])
  const period = `${MONTHS[month]} ${year}`

  function onDownload() {
    window.print()
  }

  return (
    <main className="paye-calc-body bg-white px-4 sm:px-6 pt-8 pb-12">
      <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-6">

        {/* ── Inputs ── */}
        <div className="bg-brand-50 border border-brand-300 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#111]">Payslip details</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={label}>Employer / company</label>
              <input className={input} value={employer} onChange={(e) => setEmployer(e.target.value)} placeholder="Company name" />
            </div>
            <div>
              <label className={label}>Employee name</label>
              <input className={input} value={employee} onChange={(e) => setEmployee(e.target.value)} placeholder="Full name" />
            </div>
            <div>
              <label className={label}>KRA PIN (optional)</label>
              <input className={input} value={kraPin} onChange={(e) => setKraPin(e.target.value)} placeholder="A000000000A" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={label}>Month</label>
                <select className={input} value={month} onChange={(e) => setMonth(Number(e.target.value))}>
                  {MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className={label}>Year</label>
                <p className={input}>2026</p>
              </div>
            </div>
          </div>

          <div className="border-t border-brand-300/60 pt-4 grid sm:grid-cols-2 gap-4">
            <div>
              <label className={label}>Basic salary (KES)</label>
              <input type="number" className={input} value={basic} onChange={(e) => setBasic(Number(e.target.value))} />
            </div>
            <div>
              <label className={label}>Allowances (taxable)</label>
              <input type="number" className={input} value={allowances} onChange={(e) => setAllowances(Number(e.target.value))} />
            </div>
            <div>
              <label className={label}>HELB (optional)</label>
              <input type="number" className={input} value={helb} onChange={(e) => setHelb(Number(e.target.value))} />
            </div>
            <div>
              <label className={label}>SACCO (optional)</label>
              <input type="number" className={input} value={sacco} onChange={(e) => setSacco(Number(e.target.value))} />
            </div>
          </div>
        </div>

        {/* ── Live preview ── */}
        <div className="space-y-4">
          <div className="bg-white border border-[#eee] rounded-2xl p-5 sm:p-6 shadow-sm">
            <PayslipSheet employer={employer} employee={employee} kraPin={kraPin} period={period} basic={basic} allowances={allowances} c={c} />
          </div>
          <button
            onClick={onDownload}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-brand text-white text-sm font-semibold hover:opacity-90 transition-all"
          >
            <Download className="w-4 h-4" />
            Print / save payslip PDF (free)
          </button>
          <p className="text-center text-xs text-emerald-700">Save as PDF from the print dialog. No sign-up or contact details required to download.</p>
          <p className="text-center text-xs">Need help? <a className="underline" href="mailto:hello@payecalculator.co.ke">Email us</a>. Please leave salary figures and tax PINs out of your email.</p>
        </div>
      </div>

      {/* ── Portaled print copy (single page) ── */}
      {mounted && createPortal(
        <div className="print-sheet payslip-print">
          <PayslipSheet employer={employer} employee={employee} kraPin={kraPin} period={period} basic={basic} allowances={allowances} c={c} />
        </div>,
        document.body
      )}
    </main>
  )
}
