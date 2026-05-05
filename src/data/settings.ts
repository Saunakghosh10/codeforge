export const settingsSidebarSections = [
  {
    title: "Account",
    items: [
      { id: "profile", label: "Profile", icon: "user", danger: false },
      { id: "security", label: "Security", icon: "lock", danger: false },
      { id: "billing", label: "Billing", icon: "credit-card", danger: false },
    ],
  },
  {
    title: "Preferences",
    items: [
      { id: "appearance", label: "Appearance", icon: "sparkles", danger: false },
      { id: "notifications", label: "Notifications", icon: "bell", danger: false },
      { id: "editor", label: "Editor", icon: "monitor", danger: false },
    ],
  },
  {
    title: "Other",
    items: [
      { id: "student-discount", label: "Student Discount", icon: "graduation-cap", danger: false },
      { id: "referrals", label: "Refer a Friend", icon: "gift", danger: false },
      { id: "sign-out", label: "Sign Out", icon: "log-out", danger: true },
    ],
  },
] as const;

export const settingsProfile = {
  initials: "SK",
  fields: [
    {
      id: "displayName",
      label: "Display Name",
      description: "Shown on your profile and leaderboard",
      value: "Saunak Official",
      type: "text",
    },
    {
      id: "username",
      label: "Username",
      description: "Your unique @handle",
      value: "saunakofficial10",
      type: "text",
    },
    {
      id: "email",
      label: "Email",
      description: "Used for login and notifications",
      value: "saunak@example.com",
      type: "email",
    },
    {
      id: "location",
      label: "Location",
      description: "Optional, shown on your profile",
      value: "Haldia, West Bengal",
      type: "text",
    },
  ],
} as const;

export const settingsPlan = {
  name: "Free Plan",
  details: "Chapter 1 access · 20 AI messages/day · No daily challenges",
  href: "/pricing",
} as const;

export const settingsNotifications = [
  {
    id: "dailyChallenge",
    label: "Daily challenge reminder",
    description: "Get a push notification when today's challenge is ready",
    enabled: true,
  },
  {
    id: "streakReminder",
    label: "Streak reminder",
    description: "Remind me if I haven't done an exercise by 8 PM",
    enabled: true,
  },
  {
    id: "weeklyEmail",
    label: "Weekly progress email",
    description: "Summary of your XP, exercises, and rank every Monday",
    enabled: false,
  },
  {
    id: "leaderboard",
    label: "Leaderboard updates",
    description: "When someone overtakes your rank",
    enabled: false,
  },
  {
    id: "newLanguages",
    label: "New language launches",
    description: "When a new language journey is added",
    enabled: true,
  },
] as const;

export const settingsEditorPreferences = {
  selects: [
    {
      id: "fontSize",
      label: "Font Size",
      description: "Code editor font size in pixels",
      options: ["12px", "13px", "14px", "16px"],
      value: "13px",
    },
    {
      id: "keyBindings",
      label: "Key Bindings",
      description: "Editor keyboard shortcuts style",
      options: ["Default", "VIM", "Emacs"],
      value: "Default",
    },
    {
      id: "tabWidth",
      label: "Tab Width",
      description: "Spaces per indentation level",
      options: ["2 spaces", "4 spaces", "Tabs"],
      value: "4 spaces",
    },
  ],
  toggles: [
    {
      id: "autosave",
      label: "Auto-save code",
      description: "Automatically save your code every 30 seconds",
      enabled: true,
    },
    {
      id: "lineNumbers",
      label: "Show line numbers",
      description: "Display line numbers in the editor gutter",
      enabled: true,
    },
  ],
} as const;

export const settingsDangerActions = [
  {
    id: "reset-progress",
    label: "Reset all progress",
    description:
      "Permanently delete all exercise completions and XP. Cannot be undone.",
  },
  {
    id: "delete-account",
    label: "Delete account",
    description:
      "Permanently delete your CodeForge account and all associated data.",
  },
] as const;
