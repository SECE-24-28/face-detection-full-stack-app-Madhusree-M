"use client";

type NavBarProps = {
  userName: string;
  onLogout: () => void;
};

export default function NavBar({ userName, onLogout }: NavBarProps) {
  return (
    <header className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-950 px-6 py-5 text-slate-50 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Face Detect App</p>
        <p className="mt-1 text-lg font-semibold">Welcome, {userName}</p>
      </div>
      <button
        type="button"
        onClick={onLogout}
        className="rounded-2xl bg-white px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
      >
        Logout
      </button>
    </header>
  );
}
