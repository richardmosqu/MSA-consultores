'use client'

import { useState } from 'react'

// Lógica de las calculadoras, sin estilos: cada propuesta arma su propia interfaz con estos hooks
// (ver Calculators.tsx para la versión general).

export const ITBMS_RATES = { general: 0.07, special: 0.1, tobacco: 0.15 } as const
export type ItbmsRate = keyof typeof ITBMS_RATES

const toNumber = (v: string) => {
  const n = Number(v.replace(/[^\d.]/g, ''))
  return Number.isFinite(n) ? n : 0
}

/** "B/. 1,234.56" (el balboa circula a la par del dólar). */
export function formatMoney(n: number, locale = 'es') {
  const tag = locale === 'es' ? 'es-PA' : locale === 'pt' ? 'pt-BR' : locale === 'it' ? 'it-IT' : 'en-US'
  return `B/. ${new Intl.NumberFormat(tag, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)}`
}

/** Décimo tercer mes: cada partida = salarios de 4 meses / 12. */
export function useXiii(initial = '1200') {
  const [salary, setSalary] = useState(initial)
  const monthly = toNumber(salary)
  const perInstallment = (monthly * 4) / 12
  return { salary, setSalary, monthly, perInstallment, perYear: perInstallment * 3 }
}

/** ITBMS: impuesto y total, a partir de la base o de un monto que ya lo incluye. */
export function useItbms(initial = '1000') {
  const [amount, setAmount] = useState(initial)
  const [rate, setRate] = useState<ItbmsRate>('general')
  const [includesTax, setIncludesTax] = useState(false)
  const value = toNumber(amount)
  const r = ITBMS_RATES[rate]
  const base = includesTax ? value / (1 + r) : value
  const tax = base * r
  return { amount, setAmount, rate, setRate, includesTax, setIncludesTax, ratePct: Math.round(r * 100), base, tax, total: base + tax }
}
