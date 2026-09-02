import { RachaForm } from '@/components/racha-form'
import { ThemeToggle } from '@/components/theme-toggle'

export default function Page() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 py-8 sm:py-12">
      <header className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Racha Aí <span aria-hidden="true">💸</span>
          </h1>
          <p className="mt-1 text-pretty text-muted-foreground">
            Divida a conta sem complicação.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <RachaForm />

      <footer className="mt-auto pt-10 text-center text-xs text-muted-foreground">
        <p>Projeto acadêmico — 2CAW</p>
        <p className="mt-0.5">Desenvolvido por Celso Augusto</p>
      </footer>
    </main>
  )
}
