"use client";

import Link from "next/link";
import {
  Bell,
  BookOpenCheck,
  CreditCard,
  Gift,
  GraduationCap,
  Lock,
  LogOut,
  Monitor,
  Sparkles,
  Upload,
  User,
} from "lucide-react";
import { useMemo, useState } from "react";

import {
  settingsDangerActions,
  settingsEditorPreferences,
  settingsNotifications,
  settingsPlan,
  settingsProfile,
  settingsSidebarSections,
} from "@/data/settings";
import { cn } from "@/lib/utils";

type SidebarId =
  (typeof settingsSidebarSections)[number]["items"][number]["id"];
type ProfileFieldId = (typeof settingsProfile.fields)[number]["id"];
type NotificationId = (typeof settingsNotifications)[number]["id"];
type SelectId = (typeof settingsEditorPreferences.selects)[number]["id"];
type EditorToggleId = (typeof settingsEditorPreferences.toggles)[number]["id"];

const iconMap = {
  user: User,
  lock: Lock,
  "credit-card": CreditCard,
  sparkles: Sparkles,
  bell: Bell,
  monitor: Monitor,
  "graduation-cap": GraduationCap,
  gift: Gift,
  "log-out": LogOut,
} as const;

function Toggle({
  checked,
  onToggle,
}: {
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={checked}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full transition",
        checked
          ? "bg-[#ff4fa2]"
          : "border border-white/10 bg-white/[0.04]",
      )}
    >
      <span
        className={cn(
          "absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white transition",
          checked ? "left-[23px]" : "left-[3px]",
        )}
      />
    </button>
  );
}

export function SettingsPageContent() {
  const [activeItem, setActiveItem] = useState<SidebarId>("profile");
  const [profileFields, setProfileFields] = useState<Record<ProfileFieldId, string>>(
    () =>
      Object.fromEntries(
        settingsProfile.fields.map((field) => [field.id, field.value]),
      ) as Record<ProfileFieldId, string>,
  );
  const [notificationState, setNotificationState] = useState<
    Record<NotificationId, boolean>
  >(
    () =>
      Object.fromEntries(
        settingsNotifications.map((item) => [item.id, item.enabled]),
      ) as Record<NotificationId, boolean>,
  );
  const [selectState, setSelectState] = useState<Record<SelectId, string>>(
    () =>
      Object.fromEntries(
        settingsEditorPreferences.selects.map((item) => [item.id, item.value]),
      ) as Record<SelectId, string>,
  );
  const [editorToggleState, setEditorToggleState] = useState<
    Record<EditorToggleId, boolean>
  >(
    () =>
      Object.fromEntries(
        settingsEditorPreferences.toggles.map((item) => [item.id, item.enabled]),
      ) as Record<EditorToggleId, boolean>,
  );

  const changedProfile = useMemo(
    () =>
      settingsProfile.fields.some(
        (field) => profileFields[field.id] !== field.value,
      ),
    [profileFields],
  );

  return (
    <main className="flex min-h-screen flex-col pt-16 lg:flex-row">
      <aside className="border-b border-white/10 bg-[#0f0f19] px-5 py-6 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:w-[220px] lg:shrink-0 lg:border-b-0 lg:border-r lg:px-3 lg:py-7">
        {settingsSidebarSections.map((section) => (
          <div key={section.title} className="mt-1 first:mt-0">
            <p className="px-3 pb-2 pt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/25">
              {section.title}
            </p>
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = iconMap[item.icon];

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveItem(item.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-[1rem] px-3 py-2.5 text-left text-sm font-medium transition",
                      activeItem === item.id
                        ? "bg-[#ff4fa2]/10 text-[#ff77b6]"
                        : "text-white/52 hover:bg-white/[0.04] hover:text-white",
                      item.danger && activeItem !== item.id && "text-red-300/80 hover:text-red-200",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </aside>

      <section className="w-full px-5 pb-16 pt-10 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-[760px]">
          <section className="mb-10">
            <h1 className="font-[family:var(--font-heading)] text-3xl font-semibold tracking-[-0.05em] text-white">
              Profile
            </h1>
            <p className="mt-1 text-sm text-white/55">
              Your public information visible to other CodeForge users.
            </p>

            <div className="mt-6 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
              <div className="flex items-center gap-5 px-6 py-6">
                <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full border-[3px] border-[#ff4fa2]/35 bg-[#ff4fa2]/12 text-[26px] font-semibold text-[#ff77b6]">
                  {settingsProfile.initials}
                </div>
                <div>
                  <button
                    type="button"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 text-sm font-medium text-white/72 transition hover:border-white/20 hover:text-white"
                  >
                    <Upload className="h-4 w-4" />
                    Upload photo
                  </button>
                  <p className="mt-2 text-xs text-white/30">
                    PNG or JPG. Max 2MB.
                  </p>
                </div>
              </div>

              {settingsProfile.fields.map((field) => (
                <div
                  key={field.id}
                  className="flex flex-col gap-4 border-t border-white/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="sm:max-w-[320px]">
                    <p className="text-sm font-medium text-white">{field.label}</p>
                    <p className="mt-1 text-sm text-white/50">{field.description}</p>
                  </div>
                  <input
                    type={field.type}
                    value={profileFields[field.id]}
                    onChange={(event) =>
                      setProfileFields((current) => ({
                        ...current,
                        [field.id]: event.target.value,
                      }))
                    }
                    className="h-10 w-full rounded-[0.9rem] border border-white/10 bg-[#161625] px-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#ff4fa2]/35 sm:w-[220px]"
                  />
                </div>
              ))}

              <div className="flex justify-end gap-3 border-t border-white/10 px-6 py-5">
                <button
                  type="button"
                  onClick={() =>
                    setProfileFields(
                      Object.fromEntries(
                        settingsProfile.fields.map((field) => [field.id, field.value]),
                      ) as Record<ProfileFieldId, string>,
                    )
                  }
                  className="inline-flex h-10 items-center justify-center rounded-full border border-white/10 bg-transparent px-4 text-sm font-medium text-white/60 transition hover:border-white/20 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="inline-flex h-10 items-center justify-center rounded-full bg-[#ff4fa2] px-5 text-sm font-semibold text-white transition hover:bg-[#e23a91]"
                >
                  {changedProfile ? "Save changes" : "Saved"}
                </button>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-white">Plan & Billing</h2>
            <p className="mt-1 text-sm text-white/55">
              Manage your subscription and payment details.
            </p>

            <div className="mt-6 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-5">
              <div className="rounded-[1.5rem] border border-white/10 bg-[#161625] p-5">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ff4fa2]/10 text-xl text-[#ff77b6]">
                    <BookOpenCheck className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-base font-semibold text-white">
                      {settingsPlan.name}
                    </p>
                    <p className="mt-1 text-sm text-white/50">
                      {settingsPlan.details}
                    </p>
                  </div>
                  <Link
                    href={settingsPlan.href}
                    className="inline-flex h-10 items-center justify-center rounded-full bg-[#ff4fa2] px-5 text-sm font-semibold text-white transition hover:bg-[#e23a91]"
                  >
                    Upgrade
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-white">Notifications</h2>
            <p className="mt-1 text-sm text-white/55">
              Choose what you want to be notified about.
            </p>

            <div className="mt-6 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
              {settingsNotifications.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-5 first:border-t-0"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="mt-1 text-sm text-white/50">{item.description}</p>
                  </div>
                  <Toggle
                    checked={notificationState[item.id]}
                    onToggle={() =>
                      setNotificationState((current) => ({
                        ...current,
                        [item.id]: !current[item.id],
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-white">Editor Preferences</h2>
            <p className="mt-1 text-sm text-white/55">
              Customize your coding environment.
            </p>

            <div className="mt-6 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
              {settingsEditorPreferences.selects.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 border-t border-white/10 px-6 py-5 first:border-t-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="sm:max-w-[320px]">
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="mt-1 text-sm text-white/50">{item.description}</p>
                  </div>
                  <select
                    value={selectState[item.id]}
                    onChange={(event) =>
                      setSelectState((current) => ({
                        ...current,
                        [item.id]: event.target.value,
                      }))
                    }
                    className="h-10 rounded-[0.9rem] border border-white/10 bg-[#161625] px-4 text-sm text-white outline-none transition focus:border-[#ff4fa2]/35"
                  >
                    {item.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              ))}

              {settingsEditorPreferences.toggles.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-5"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="mt-1 text-sm text-white/50">{item.description}</p>
                  </div>
                  <Toggle
                    checked={editorToggleState[item.id]}
                    onToggle={() =>
                      setEditorToggleState((current) => ({
                        ...current,
                        [item.id]: !current[item.id],
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-red-300">Danger Zone</h2>
            <p className="mt-1 text-sm text-white/55">
              Irreversible actions. Proceed with caution.
            </p>

            <div className="mt-6 overflow-hidden rounded-[2rem] border border-red-400/15 bg-red-500/[0.04]">
              {settingsDangerActions.map((action) => (
                <div
                  key={action.id}
                  className="flex items-center justify-between gap-4 border-t border-red-400/10 px-6 py-5 first:border-t-0"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{action.label}</p>
                    <p className="mt-1 text-sm text-white/35">{action.description}</p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex h-10 items-center justify-center rounded-full border border-red-400/30 bg-transparent px-4 text-sm font-medium text-red-300 transition hover:bg-red-500/10 hover:text-red-200"
                  >
                    {action.label}
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
