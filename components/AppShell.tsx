"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import {
  ChartBarIcon,
  HomeIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";

type AppShellProps = {
  children: React.ReactNode;
};

type NavItem = {
  href: string;
  label: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  isPrimary?: boolean;
};

function GymBarbellIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden="true" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8v8M5.5 6v12M8 9v6M16 9v6M18.5 6v12M21 8v8" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h8" />
    </svg>
  );
}

function GymMachineIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <g fill="currentColor">
        <rect x="5" y="5.7" width="14" height="1.4" rx="0.7" />

        <rect x="2.1" y="4.8" width="0.9" height="3.2" rx="0.45" />
        <rect x="3.3" y="4.4" width="1" height="4" rx="0.5" />
        <rect x="4.6" y="4" width="1.1" height="4.8" rx="0.55" />

        <rect x="18.3" y="4" width="1.1" height="4.8" rx="0.55" />
        <rect x="19.6" y="4.4" width="1" height="4" rx="0.5" />
        <rect x="20.9" y="4.8" width="0.9" height="3.2" rx="0.45" />

        <rect x="8.2" y="7" width="0.9" height="4.2" rx="0.45" />
        <rect x="14.9" y="7" width="0.9" height="4.2" rx="0.45" />

        <path d="M10.2 12h3.6c0.5 0 0.9 0.2 1.1 0.6l1.4 2.1c0.4 0.6-0.1 1.4-0.8 1.4h-7.1c-0.7 0-1.2-0.8-0.8-1.4l1.4-2.1c0.2-0.4 0.6-0.6 1.2-0.6Z" />
        <rect x="8.7" y="16" width="1" height="3.2" rx="0.5" />
        <rect x="14.3" y="16" width="1" height="3.2" rx="0.5" />
      </g>
    </svg>
  );
}

const NAV_ITEMS: NavItem[] = [
  { href: "/inicio", label: "Home", Icon: HomeIcon },
  { href: "/evolucao", label: "Progresso", Icon: ChartBarIcon },
  { href: "/adicionar-treino", label: "Adicionar treino", Icon: GymBarbellIcon, isPrimary: true },
  { href: "/aparelhos", label: "Aparelhos", Icon: GymMachineIcon },
  { href: "/perfil", label: "Perfil", Icon: UserCircleIcon },
];

function isItemActive(pathname: string, href: string, isPrimary = false) {
  if (isPrimary) {
    return false;
  }

  const cleanHref = href.split("?")[0];
  return pathname === cleanHref;
}

function mobileNavItemClass(active: boolean) {
  return active
    ? "group flex h-12 w-12 items-center justify-center rounded-full bg-cyan-400 text-zinc-950"
    : "group flex h-12 w-12 items-center justify-center rounded-full text-zinc-300 hover:bg-zinc-900 hover:text-cyan-300";
}

function desktopNavItemClass(active: boolean) {
  return active
    ? "flex items-center gap-3 rounded-full bg-cyan-400 px-4 py-2 text-zinc-950"
    : "flex items-center gap-3 rounded-full px-4 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-cyan-300";
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(6,182,212,0.13),transparent_55%),linear-gradient(180deg,#0a0f12_0%,#050709_100%)] pt-[env(safe-area-inset-top)] text-zinc-100">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl">
        <aside className="hidden w-64 flex-col border-r border-cyan-950/70 bg-zinc-950/70 px-5 py-6 md:flex">
          <p className="text-2xl font-bold tracking-tight text-cyan-300">TexFit</p>
          <p className="mt-2 text-sm text-zinc-400">Seu treino, seu progresso.</p>
          <nav className="mt-10 space-y-2">
            {NAV_ITEMS.filter((item) => !item.isPrimary).map((item) => {
              const active = isItemActive(pathname, item.href);

              return (
                <Link key={item.href} href={item.href} className={desktopNavItemClass(active)}>
                  <item.Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto space-y-2 rounded-2xl border border-cyan-900/80 bg-zinc-900/70 p-4">
            <p className="text-sm text-zinc-300">{user?.displayName ?? "Usuario"}</p>
            <p className="text-xs text-zinc-500">{user?.email ?? "Sem email"}</p>
            <button
              type="button"
              onClick={() => {
                void logout().then(() => {
                  router.replace("/login");
                });
              }}
              className="mt-2 w-full rounded-xl border border-cyan-500/70 px-3 py-2 text-sm text-cyan-300 hover:bg-cyan-400 hover:text-zinc-950"
            >
              Sair
            </button>
          </div>
        </aside>

        <main className="flex-1 px-4 pb-28 pt-6 md:px-8 md:pb-8 md:pt-8">{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-4 z-50 mx-auto flex w-[min(92vw,460px)] items-center justify-around rounded-full border border-cyan-800/70 bg-zinc-950/90 p-2 shadow-[0_15px_40px_rgba(0,0,0,0.45)] backdrop-blur md:hidden">
        {NAV_ITEMS.map((item) => {
          const active = isItemActive(pathname, item.href, item.isPrimary);

          if (item.isPrimary) {
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                className="-mt-7 flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/60 bg-cyan-400 text-zinc-950 shadow-[0_10px_30px_rgba(6,182,212,0.45)] transition hover:brightness-110"
              >
                <item.Icon className="h-8 w-8" />
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              className={mobileNavItemClass(active)}
            >
              <item.Icon className="h-6 w-6" />
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
