import { NavLink } from 'react-router-dom';

function IconScoreboard(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={props.className ?? 'h-5 w-5'}>
      <path
        d="M4 6.5C4 5.12 5.12 4 6.5 4h11C18.88 4 20 5.12 20 6.5v11c0 1.38-1.12 2.5-2.5 2.5h-11C5.12 20 4 18.88 4 17.5v-11Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path d="M7 16v-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M12 16V8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M17 16v-3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function IconPlus(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={props.className ?? 'h-5 w-5'}>
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconHistory(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={props.className ?? 'h-5 w-5'}>
      <path
        d="M7 7.5h10.5M7 12h7.5M7 16.5h10.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M6.5 4h11C18.88 4 20 5.12 20 6.5v11c0 1.38-1.12 2.5-2.5 2.5h-11C5.12 20 4 18.88 4 17.5v-11C4 5.12 5.12 4 6.5 4Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function IconPlayers(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={props.className ?? 'h-5 w-5'}>
      <path
        d="M16 11.2c1.6 0 2.9-1.3 2.9-2.9S17.6 5.4 16 5.4s-2.9 1.3-2.9 2.9 1.3 2.9 2.9 2.9Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M8 12.6c2 0 3.6-1.6 3.6-3.6S10 5.4 8 5.4 4.4 7 4.4 9 6 12.6 8 12.6Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M3.7 19.2c.3-3 2.4-5.1 4.9-5.1s4.6 2.1 4.9 5.1"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M13.3 19.2c.2-2.3 1.8-3.9 3.8-3.9s3.6 1.6 3.8 3.9"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

const linkBase =
  'px-3 py-2 rounded-md text-sm font-medium transition border border-transparent flex items-center gap-2';
const inactive =
  'text-slate-200 hover:text-white hover:bg-slate-900/60';
const active =
  'text-white bg-slate-900/80 border-slate-700';

function NavItem(props: {
  to: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <NavLink
      to={props.to}
      className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}
    >
      <span className="text-slate-100">{props.icon}</span>
      <span className="hidden sm:inline">{props.label}</span>
    </NavLink>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-slate-950/70 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-3 flex items-center justify-between gap-3">
        <div className="font-semibold tracking-tight truncate">
          Seven Bridge Score
        </div>

        <nav className="flex items-center gap-2">
          <NavItem to="/scoreboard" label="Scoreboard" icon={<IconScoreboard className="h-5 w-5" />} />
          <NavItem to="/score" label="New Round" icon={<IconPlus className="h-5 w-5" />} />
          <NavItem to="/rounds" label="History" icon={<IconHistory className="h-5 w-5" />} />
          <NavItem to="/players" label="Players" icon={<IconPlayers className="h-5 w-5" />} />
        </nav>
      </div>
    </header>
  );
}

