import { CheckCircle2, Download, PlusSquare, Share, Smartphone, X } from 'lucide-react';

interface InstallGuideModalProps {
  isStandalone: boolean;
  canPromptInstall: boolean;
  onTriggerInstall: () => void;
  onClose: () => void;
}

export function InstallGuideModal({
  isStandalone,
  canPromptInstall,
  onTriggerInstall,
  onClose,
}: InstallGuideModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-fairway-deep/60 p-0 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
    >
      <div className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-linen p-5 sm:p-6 shadow-2xl max-h-[90dvh] overflow-y-auto safe-bottom animate-fade-slide-up">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="install-modal-title"
              className="font-serif text-xl font-semibold text-fairway-deep"
            >
              Installer sur téléphone ou tablette
            </h2>
            <p className="mt-1 text-sm text-muted">
              Pour ouvrir le jeu comme une vraie application, même sans connexion internet.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-card text-muted hover:text-ink border border-border-soft"
            aria-label="Fermer le guide d'installation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isStandalone ? (
          <div className="mt-5 flex items-center gap-3 rounded-2xl border border-green/30 bg-sage p-4 text-fairway-deep">
            <CheckCircle2 className="h-7 w-7 shrink-0 text-green" />
            <div>
              <p className="font-semibold">Application déjà installée !</p>
              <p className="text-sm text-muted">
                Le Green des Remèdes fonctionne en mode autonome et hors-ligne.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {canPromptInstall && (
              <div className="rounded-2xl border border-gold/50 bg-gold-soft p-4">
                <p className="text-sm font-semibold text-fairway-deep">
                  Installation rapide (Android / Chrome)
                </p>
                <p className="mt-1 text-xs text-muted">
                  Ajoutez l&apos;icône directement sur votre écran d&apos;accueil en un geste.
                </p>
                <button
                  type="button"
                  onClick={onTriggerInstall}
                  className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-fairway px-4 py-2.5 text-sm font-semibold text-linen shadow-sm hover:bg-fairway-deep"
                >
                  <Download className="h-4 w-4" />
                  Installer l&apos;application
                </button>
              </div>
            )}

            <div className="rounded-2xl border border-border-soft bg-card p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-fairway-deep">
                <Smartphone className="h-4 w-4 text-terracotta" />
                Sur iPhone ou iPad (Safari)
              </div>
              <ol className="mt-3 space-y-3 text-sm text-ink">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage text-xs font-bold text-fairway">
                    1
                  </span>
                  <span>
                    Touchez le bouton{' '}
                    <span className="inline-flex items-center gap-1 rounded bg-linen px-1.5 py-0.5 font-semibold text-fairway-deep">
                      <Share className="h-3.5 w-3.5" /> Partager
                    </span>{' '}
                    en bas (ou en haut sur iPad) de Safari.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage text-xs font-bold text-fairway">
                    2
                  </span>
                  <span>
                    Faites défiler et choisissez{' '}
                    <span className="inline-flex items-center gap-1 rounded bg-linen px-1.5 py-0.5 font-semibold text-fairway-deep">
                      <PlusSquare className="h-3.5 w-3.5" /> Sur l&apos;écran d&apos;accueil
                    </span>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage text-xs font-bold text-fairway">
                    3
                  </span>
                  <span>
                    Touchez <strong>Ajouter</strong> en haut à droite. L&apos;icône verte
                    apparaîtra parmi vos applications !
                  </span>
                </li>
              </ol>
            </div>

            {!canPromptInstall && (
              <div className="rounded-2xl border border-border-soft bg-card p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-fairway-deep">
                  <Download className="h-4 w-4 text-green" />
                  Sur Android (Chrome)
                </div>
                <p className="mt-2 text-sm text-ink">
                  Ouvrez le menu <strong>⋮</strong> en haut à droite de Chrome puis touchez{' '}
                  <strong>« Installer l&apos;application »</strong> ou{' '}
                  <strong>« Ajouter à l&apos;écran d&apos;accueil »</strong>.
                </p>
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-5 min-h-[48px] w-full rounded-xl border border-border-soft bg-card px-4 py-2.5 text-sm font-semibold text-ink hover:bg-linen-deep"
        >
          Fermer
        </button>
      </div>
    </div>
  );
}
