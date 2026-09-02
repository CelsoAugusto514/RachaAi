const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

/** Formata um número (em reais) no padrão brasileiro: R$ 1.250,00 */
export function formatBRL(value: number): string {
  if (!Number.isFinite(value)) return brl.format(0)
  return brl.format(value)
}

/**
 * Converte a string digitada em um campo de moeda (apenas dígitos = centavos)
 * para um número em reais. Ex: "20000" -> 200.00
 */
export function parseCurrencyInput(raw: string): number {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return 0
  return Number(digits) / 100
}

/**
 * Exibe o valor em reais como texto de campo no padrão brasileiro,
 * sem o símbolo "R$". Ex: 200 -> "200,00"
 */
export function formatCurrencyField(value: number): string {
  if (!value) return ''
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}
