"use client";

import {
  ArrowLeftRight,
  BriefcaseBusiness,
  FileText,
  LayoutDashboard,
  LogOut,
  Radio,
  TrendingUp,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "My Investments", href: "/investments", icon: BriefcaseBusiness },
  { label: "Performance", href: "/performance", icon: TrendingUp },
  { label: "Transactions", href: "/transactions", icon: ArrowLeftRight },
  { label: "Documents", href: "/documents", icon: FileText },
  { label: "Broadcast", href: "/broadcast", icon: Radio },
] as const;

type InvestorSidebarProps = {
  /** Current route path for active nav highlight */
  activeHref: string;
};

function ProfileSettingsDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [emailNotif, setEmailNotif] = useState(true);
  const [paymentNotif, setPaymentNotif] = useState(true);
  const [dealNotif, setDealNotif] = useState(true);
  const [marketingNotif, setMarketingNotif] = useState(false);
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false);

  useEffect(() => {
    if (!open) setDeleteConfirmVisible(false);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-labelledby="profile-drawer-title">
      <button
        type="button"
        aria-label="Close profile"
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="absolute right-0 top-0 flex h-full w-full max-w-[500px] flex-col border-l border-slate-200 bg-white shadow-[-16px_0_48px_-12px_rgba(15,23,42,0.2)]">
        <div className="shrink-0 border-b border-slate-100 bg-white px-5 py-5 md:px-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 id="profile-drawer-title" className="text-xl font-bold tracking-tight text-slate-900">
                Profile &amp; Settings
              </h2>
              <p className="mt-1 text-sm text-slate-500">Manage your account</p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="shrink-0 rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 shadow-sm transition hover:bg-slate-50 hover:text-slate-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 md:px-6">
          <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm md:p-6">
            <h3 className="text-base font-bold text-slate-900">Personal Information</h3>
            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="profile-first" className="block text-sm font-medium text-slate-700">
                  First Name <span className="font-normal text-slate-400">(Read-only)</span>
                </label>
                <input
                  id="profile-first"
                  type="text"
                  readOnly
                  defaultValue="John"
                  aria-readonly="true"
                  className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-600 shadow-sm outline-none"
                />
              </div>
              <div>
                <label htmlFor="profile-last" className="block text-sm font-medium text-slate-700">
                  Last Name <span className="font-normal text-slate-400">(Read-only)</span>
                </label>
                <input
                  id="profile-last"
                  type="text"
                  readOnly
                  defaultValue="Doe"
                  aria-readonly="true"
                  className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-600 shadow-sm outline-none"
                />
              </div>
              <div>
                <label htmlFor="profile-email" className="block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  id="profile-email"
                  type="email"
                  defaultValue="john.doe@example.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label htmlFor="profile-phone" className="block text-sm font-medium text-slate-700">
                  Phone
                </label>
                <input
                  id="profile-phone"
                  type="tel"
                  defaultValue="+1 (555) 000-0000"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>
            <button
              type="button"
              className="mt-6 w-full rounded-xl bg-emerald-500 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600"
            >
              Save Changes
            </button>
          </section>

          <section className="mt-6 rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm md:p-6">
            <h3 className="text-base font-bold text-slate-900">Notification Preferences</h3>
            <div className="mt-5 space-y-4">
              {(
                [
                  { id: "email-notif", label: "Email Notifications", checked: emailNotif, set: setEmailNotif },
                  { id: "pay-notif", label: "Payment Notifications", checked: paymentNotif, set: setPaymentNotif },
                  { id: "deal-notif", label: "Deal Updates", checked: dealNotif, set: setDealNotif },
                  { id: "mkt-notif", label: "Marketing Communications", checked: marketingNotif, set: setMarketingNotif },
                ] as const
              ).map((row) => (
                <div
                  key={row.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-3"
                >
                  <span className="text-sm font-medium text-slate-800" id={`${row.id}-label`}>
                    {row.label}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-labelledby={`${row.id}-label`}
                    aria-checked={row.checked}
                    onClick={() => row.set(!row.checked)}
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                      row.checked ? "bg-emerald-500" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${
                        row.checked ? "left-[22px]" : "left-0.5"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="mt-6 w-full rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
            >
              Save Preferences
            </button>
          </section>

          <section className="mt-6 rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm md:p-6">
            <h3 className="text-base font-bold text-slate-900">Security</h3>
            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="profile-current-pw" className="block text-sm font-medium text-slate-700">
                  Current Password
                </label>
                <input
                  id="profile-current-pw"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label htmlFor="profile-new-pw" className="block text-sm font-medium text-slate-700">
                  New Password
                </label>
                <input
                  id="profile-new-pw"
                  type="password"
                  autoComplete="new-password"
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label htmlFor="profile-confirm-pw" className="block text-sm font-medium text-slate-700">
                  Confirm Password
                </label>
                <input
                  id="profile-confirm-pw"
                  type="password"
                  autoComplete="new-password"
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>
            <button
              type="button"
              className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              Update Password
            </button>
          </section>

          <section className="mt-6 rounded-xl border border-red-200 bg-red-50/40 p-5 shadow-sm md:p-6">
            <h3 className="text-base font-bold text-red-900">Delete Account</h3>
            <p className="mt-2 text-sm leading-relaxed text-red-900/80">
              Permanently delete your account and remove your access. This action cannot be undone.
            </p>
            <p className="mt-3 text-xs font-medium text-red-800/70">
              You will lose access to investments, documents, and all portal data associated with this account.
            </p>
            {deleteConfirmVisible ? (
              <div className="mt-5 rounded-xl border border-red-300 bg-white p-4 shadow-sm">
                <p className="text-sm font-semibold text-red-950">Are you sure?</p>
                <p className="mt-1 text-xs text-red-800/80">This is a placeholder — no account will be deleted.</p>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setDeleteConfirmVisible(false)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeleteConfirmVisible(false);
                      onClose();
                    }}
                    className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700"
                  >
                    Yes, delete account
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setDeleteConfirmVisible(true)}
                className="mt-5 w-full rounded-xl border border-red-300 bg-white py-3 text-sm font-semibold text-red-700 shadow-sm transition hover:bg-red-50"
              >
                Delete Account
              </button>
            )}
          </section>

          <div className="h-6 shrink-0" aria-hidden />
        </div>
      </div>
    </div>
  );
}

export function InvestorSidebar({ activeHref }: InvestorSidebarProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const openProfile = () => setIsProfileOpen(true);
  const closeProfile = () => setIsProfileOpen(false);

  return (
    <>
      <ProfileSettingsDrawer open={isProfileOpen} onClose={closeProfile} />

      <aside className="hidden h-screen w-72 shrink-0 flex-col justify-between bg-gradient-to-b from-[#0B1E36] to-[#0E2A4D] px-6 py-8 text-slate-100 md:fixed md:left-0 md:top-0 md:flex">
        <div className="space-y-10">
          <Link
            href="/"
            className="flex items-center gap-3.5 rounded-xl outline-none ring-offset-2 ring-offset-[#0B1E36] focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 text-lg font-bold text-white shadow-sm shadow-emerald-500/25">
              F
            </div>
            <div className="min-w-0">
              <p className="text-xl font-semibold tracking-tight">Fundex</p>
              <p className="mt-0.5 text-sm text-slate-300/90">Investor Portal</p>
            </div>
          </Link>

          <nav className="space-y-2.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.href === activeHref;
              const className = `flex w-full items-center gap-3 rounded-full px-4 py-3 text-left text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? "bg-emerald-500 text-white shadow-sm shadow-emerald-500/25"
                  : "text-slate-300/90 hover:bg-white/5 hover:text-white"
              }`;
              return (
                <Link key={item.href} href={item.href} className={className}>
                  <Icon className="h-4 w-4 shrink-0 opacity-90" />
                  <span className="min-w-0 truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/20 p-3.5 shadow-sm">
          <button
            type="button"
            onClick={openProfile}
            className="flex min-w-0 flex-1 items-center gap-3 rounded-xl text-left transition hover:opacity-95"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-600/80 text-sm font-semibold text-white">
              JD
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">John Doe</p>
              <p className="mt-0.5 text-xs text-slate-300">Investor</p>
            </div>
          </button>
          <button
            aria-label="Logout"
            type="button"
            className="shrink-0 rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </aside>
    </>
  );
}
