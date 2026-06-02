export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div>
          <h2 className="text-2xl font-black">NEXTSTORE</h2>
          <p className="mt-2 text-sm text-zinc-500">
            Loja moderna criada com React e Next.js.
          </p>
        </div>

        <div className="flex gap-6 text-sm font-medium text-zinc-600">
          <a href="#">Termos</a>
          <a href="#">Privacidade</a>
          <a href="#">Suporte</a>
        </div>
      </div>
    </footer>
  )
}