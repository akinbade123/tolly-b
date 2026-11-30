import { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import Container from '../ui/Container';
import { api } from '../../services/api';
import { isValidEmail } from '../../utils/format';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | done
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setStatus('loading');
    await api.subscribe(email);
    setStatus('done');
  };

  return (
    <section className="bg-pine py-16 text-cream sm:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-label text-gold">The Crunch Letter</p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-heading tracking-heading sm:text-4xl">Fresh batches, new flavours and member only offers.</h2>
            <p className="mt-3 text-[15px] text-cream/75">One email a fortnight. No spam, unsubscribe anytime.</p>
          </div>
          {status === 'done' ? (
            <div className="flex items-center gap-4 border border-cream/20 bg-cream/5 p-6" role="status">
              <CheckCircle2 className="h-8 w-8 shrink-0 text-gold" aria-hidden />
              <div>
                <p className="font-display text-xl">You’re on the list!</p>
                <p className="text-sm text-cream/75">Look out for a welcome note at {email}.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-invalid={!!error}
                  aria-describedby={error ? 'newsletter-error' : undefined}
                  className="h-12 min-w-0 flex-1 rounded-[3px] border border-cream/25 bg-cream/10 px-5 text-cream placeholder:text-cream/55 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[3px] bg-gold px-6 text-sm font-semibold text-forest-900 transition hover:bg-gold-400 disabled:opacity-70"
                >
                  {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <>Subscribe <ArrowRight className="h-4 w-4" aria-hidden /></>}
                </button>
              </div>
              {error && <p id="newsletter-error" className="mt-2 text-sm text-gold-100">{error}</p>}
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
