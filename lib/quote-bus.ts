export const QUOTE_EVENT = 'linkedled:prefill'

export function prefillQuote(message: string) {
  window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: { message } }))
  document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
