'use client'

import { formatBRL } from '@/lib/currency'

export type BillResult = {
  bill: number
  tipPercent: number
  tipValue: number
  total: number
  people: number
  perPerson: number
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold tabular-nums text-foreground">{value}</span>
    </div>
  )
}

export function ResultCard({ result }: { result: BillResult }) {
  return (
    <section
      aria-live="polite"
      className="mt-5 overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
    >
      <div className="border-b border-border px-6 pt-6 pb-4">
        <h2 className="text-lg font-bold text-foreground">Resumo da conta</h2>
        <div className="mt-2 divide-y divide-border">
          <Row label="Conta" value={formatBRL(result.bill)} />
          <Row
            label={`Gorjeta (${result.tipPercent}%)`}
            value={formatBRL(result.tipValue)}
          />
          <Row label="Total" value={formatBRL(result.total)} />
          <Row
            label="Pessoas"
            value={`${result.people} ${result.people === 1 ? 'pessoa' : 'pessoas'}`}
          />
        </div>
      </div>

      <div className="bg-primary px-6 py-8 text-center text-primary-foreground">
        <p className="text-sm font-medium uppercase tracking-wide opacity-90">
          Cada pessoa paga
        </p>
        <p className="mt-1 text-5xl font-extrabold tabular-nums text-balance sm:text-6xl">
          {formatBRL(result.perPerson)}
        </p>
      </div>
    </section>
  )
}
