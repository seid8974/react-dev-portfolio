import { CheckCircle2, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

const ThankYou = () => (
  <main className="min-h-screen bg-black px-4 py-12 flex items-center justify-center">
    <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center sm:p-12">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15">
        <CheckCircle2 className="h-9 w-9 text-primary" aria-hidden="true" />
      </div>

      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">Message received</p>
      <h1 className="mb-4 text-3xl font-semibold text-white sm:text-4xl">Thank you for reaching out!</h1>
      <p className="mx-auto max-w-md text-white/65">
        Your message has been sent successfully. I’ll get back to you as soon as I can.
      </p>

      <div className="mt-8 flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/65">
        <Mail className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <span>Please check your inbox for my reply.</span>
      </div>

      <Link
        to="/"
        className="mt-8 inline-flex rounded-xl bg-primary px-6 py-3 font-medium text-black transition hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-black"
      >
        Back to Home
      </Link>
    </div>
  </main>
)

export default ThankYou
