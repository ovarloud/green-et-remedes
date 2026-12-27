import { BookOpen, Flag, User } from 'lucide-react';

export type MainTab = 'home' | 'carnet' | 'profile';

interface BottomNavProps {
  activeTab: MainTab;
  unlockedCount: number;
  onChange: (tab: MainTab) => void;
}

export function BottomNav({ activeTab, unlockedCount, onChange }: BottomNavProps) {
  const tabs: Array<{ id: MainTab; label: string; icon: typeof Flag; badge?: number }> = [
    { id: 'home', label: 'Club-House', icon: Flag },
    { id: 'carnet', label: 'Mon Carnet', icon: BookOpen, badge: unlockedCount > 0 ? unlockedCount : undefined },
    { id: 'profile', label: 'Profil & App', icon: User },
  ];

  return (
    <nav
      aria-label="Navigation principale"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-border-soft bg-card/95 backdrop-blur-md safe-bottom"
    >
      <div className="mx-auto flex max-w-2xl items-center justify-around px-2 pt-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={`relative flex min-h-[52px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1.5 text-xs font-semibold transition ${
                isActive
                  ? 'text-fairway bg-sage/60'
                  : 'text-muted hover:text-ink hover:bg-linen'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="relative">
                <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                {tab.badge !== undefined && (
                  <span className="absolute -right-2.5 -top-1.5 flex min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-fairway-deep">
                    {tab.badge}
                  </span>
                )}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
