'use client'

import { useState } from 'react'
import { Minus, Plus, Calculator, RotateCcw } from 'lucide-react'
import {
  formatCurrencyField,
  parseCurrencyInput,
} from '@/lib/currency'
import { ResultCard, type BillResult } from '@/components/result-card'

type TipOption = 0 | 5 | 10 | 15 | 'custom'

const TIP_OPTIONS: { label: string; value: TipOption }[] = [
  { label: 'Sem gorjeta', value: 0 },
  { label: '5%', value: 5 },
  { label: '10%', value: 10 },
  { label: '15%', value: 15 },
  { label: 'Outro', value: 'custom' },
]

export function RachaForm() {
  const [billText, setBillText] = useState('')
  const [people, setPeople] = useState(1)
  const [tip, setTip] = useState<TipOption>(0)
  const [customTip, setCustomTip] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<BillResult | null>(null)

  const bill = parseCurrencyInput(billText)

  function handleBillChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = parseCurrencyInput(e.target.value)
    setBillText(formatCurrencyField(value))
    if (error) setError(null)
    setResult(null)
  }

  function selectTip(option: TipOption) {
    setTip(option)
    if (option !== 'custom') setCustomTip('')
    if (error) setError(null)
    setResult(null)
  }

  function currentTipPercent(): number {
    if (tip === 'custom') {
      const parsed = Number(customTip.replace(',', '.'))
      return Number.isFinite(parsed) ? parsed : Number.NaN
    }
    return tip
  }

  function handleCalculate() {
    if (bill <= 0) {
      setError('Informe o valor da conta para continuar.')
      setResult(null)
      return
    }
    if (people < 1) {
      setError('A conta precisa ter pelo menos 1 pessoa.')
      setResult(null)
      return
    }
    const tipPercent = currentTipPercent()
    if (tip === 'custom' && (customTip.trim() === '' || Number.isNaN(tipPercent))) {
      setError('Informe uma porcentagem de gorjeta válida.')
      setResult(null)
      return
    }
    if (Number.isNaN(tipPercent) || tipPercent < 0) {
      setError('A gorjeta não pode ser negativa.')
      setResult(null)
      return
    }

    const tipValue = (bill * tipPercent) / 100
    const total = bill + tipValue
    setError(null)
    setResult({
      bill,
      tipPercent,
      tipValue,
      total,
      people,
      perPerson: total / people,
    })
  }

  function handleReset() {
    setBillText('')
    setPeople(1)
    setTip(0)
    setCustomTip('')
    setError(null)
    setResult(null)
  }

  return (
    <div className="w-full">
      <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-7">
        {/* Valor da conta */}
        <div>
          <label
            htmlFor="bill"
            className="mb-2 block text-sm font-semibold text-foreground"
          >
            Valor da conta
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted-foreground">
              R$
            </span>
            <input
              id="bill"
              inputMode="numeric"
              placeholder="0,00"
              value={billText}
              onChange={handleBillChange}
              className="h-14 w-full rounded-2xl border border-input bg-background pl-12 pr-4 text-right text-2xl font-bold tabular-nums text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/40"
            />
          </div>
        </div>

        {/* Quantidade de pessoas */}
        <div className="mt-6">
          <span className="mb-2 block text-sm font-semibold text-foreground">
            Quantas pessoas?
          </span>
          <div className="flex items-center justify-between rounded-2xl border border-input bg-background p-2">
            <button
              type="button"
              onClick={() => {
                setPeople((p) => Math.max(1, p - 1))
                setResult(null)
              }}
              disabled={people <= 1}
              aria-label="Remover uma pessoa"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Minus className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="text-center">
              <span className="text-2xl font-bold tabular-nums text-foreground">
                {people}
              </span>
              <span className="ml-1 text-sm text-muted-foreground">
                {people === 1 ? 'pessoa' : 'pessoas'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setPeople((p) => p + 1)
                setResult(null)
              }}
              aria-label="Adicionar uma pessoa"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Plus className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Gorjeta */}
        <div className="mt-6">
          <span className="mb-2 block text-sm font-semibold text-foreground">
            Gorjeta
          </span>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {TIP_OPTIONS.map((option) => {
              const active = tip === option.value
              return (
                <button
                  key={String(option.value)}
                  type="button"
                  onClick={() => selectTip(option.value)}
                  aria-pressed={active}
                  className={`h-11 rounded-xl border text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    active
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-input bg-background text-foreground hover:bg-accent'
                  }`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>

          {tip === 'custom' && (
            <div className="relative mt-3">
              <input
                inputMode="decimal"
                placeholder="Ex: 12"
                value={customTip}
                onChange={(e) => {
                  setCustomTip(e.target.value.replace(/[^\d.,]/g, ''))
                  if (error) setError(null)
                  setResult(null)
                }}
                aria-label="Porcentagem personalizada de gorjeta"
                className="h-12 w-full rounded-2xl border border-input bg-background pl-4 pr-10 text-base font-semibold text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/40"
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-base font-semibold text-muted-foreground">
                %
              </span>
            </div>
          )}
        </div>

        {/* Erro */}
        {error && (
          <p
            role="alert"
            className="mt-5 rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
          >
            {error}
          </p>
        )}

        {/* Ações */}
        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={handleCalculate}
            className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-primary text-base font-bold text-primary-foreground shadow-sm transition-transform hover:brightness-105 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Calculator className="h-5 w-5" aria-hidden="true" />
            Calcular divisão
          </button>

          {result && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-input bg-background text-sm font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Nova conta
            </button>
          )}
        </div>
      </div>

      {result && <ResultCard result={result} />}
    </div>
  )
}
