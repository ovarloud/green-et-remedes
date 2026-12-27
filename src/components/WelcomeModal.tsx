import { useState } from 'react';
import { Flag, HeartPulse, Sprout } from 'lucide-react';

interface WelcomeModalProps {
  initialName: string;
  onComplete: (name: string) => void;
}

export function WelcomeModal({ initialName, onComplete }: WelcomeModalProps) {
  const [name, setName] = useState(initialName);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim();
    onComplete(cleaned || 'Maman');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-fairway-deep/65 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-linen p-6 shadow-2xl border border-gold/40 animate-fade-slide-up max-h-[92dvh] overflow-y-auto">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-fairway shadow-md">
          <img
            src="./icons/apple-touch-icon.png"
            alt="Le Green des Remèdes"
            className="h-14 w-14 rounded-xl object-cover"
          />
        </div>

        <h1 className="text-center font-serif text-2xl font-semibold text-fairway-deep">
          Bienvenue au Club-House
        </h1>
        <p className="mt-2 text-center text-sm leading-relaxed text-muted">
          <strong>Le Green des Remèdes</strong> réunit vos trois passions : le golf,
          les plantes du Sud et la médecine naturelle.
        </p>

        <div className="mt-5 space-y-2.5 rounded-2xl bg-card p-4 border border-border-soft">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-6 w-12 shrink-0 items-center justify-center rounded-full bg-sage text-[11px] font-bold text-fairway">
              Par 3
            </span>
            <p className="text-sm text-ink">
              <strong>1 coup direct :</strong> trouver le bon geste ou remède prioritaire.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-6 w-12 shrink-0 items-center justify-center rounded-full bg-gold-soft text-[11px] font-bold text-fairway-deep border border-gold/40">
              Par 4
            </span>
            <p className="text-sm text-ink">
              <strong>2 étapes :</strong> comprendre la cause, puis choisir le soin adapté.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-6 w-12 shrink-0 items-center justify-center rounded-full bg-terracotta-soft text-[11px] font-bold text-terracotta">
              Par 5
            </span>
            <p className="text-sm text-ink">
              <strong>3 étapes :</strong> analyser, soigner et retenir la précaution durable.
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <Flag className="h-3.5 w-3.5 text-gold" /> Par 72 · 18 trous
          </span>
          <span className="inline-flex items-center gap-1">
            <HeartPulse className="h-3.5 w-3.5 text-fairway" /> Santé
          </span>
          <span className="inline-flex items-center gap-1">
            <Sprout className="h-3.5 w-3.5 text-terracotta" /> Jardin du Sud
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink">
              Quel prénom inscrire sur votre carte de score ?
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex. : Maman, Claire, Marie…"
              maxLength={24}
              className="w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-fairway focus:outline-none focus:ring-2 focus:ring-fairway/20"
            />
          </label>
          <button
            type="submit"
            className="min-h-[52px] w-full rounded-xl bg-fairway px-5 py-3 text-base font-semibold text-linen shadow-md transition active:scale-[0.99] hover:bg-fairway-deep"
          >
            Entrer sur le parcours
          </button>
        </form>
      </div>
    </div>
  );
}
