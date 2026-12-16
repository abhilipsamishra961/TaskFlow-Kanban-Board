import { useState } from "react";
import {
  BellRing,
  Check,
  Info,
  Palette,
  ShieldCheck,
  Upload,
  UserRound,
} from "lucide-react";
import {
  readSettings,
  saveSettings,
} from "../../features/settings/settingsStorage";

const sections = [
  {
    title: "Profile Settings",
    description: "Manage your personal information and profile photo.",
    icon: UserRound,
  },
  {
    title: "Notifications",
    description: "Choose which workspace updates you want to receive.",
    icon: BellRing,
  },
  {
    title: "Appearance",
    description: "Personalize your workspace theme and colours.",
    icon: Palette,
  },
  {
    title: "Security",
    description: "Review account security and password options.",
    icon: ShieldCheck,
  },
  {
    title: "About TaskFlow",
    description: "Application and project information.",
    icon: Info,
  },
];

const notificationOptions = [
  {
    key: "taskUpdates",
    title: "Task updates",
    description: "Task creation, changes, and status updates.",
  },
  {
    key: "reminders",
    title: "Reminders",
    description: "Tasks due today and overdue tasks.",
  },
  {
    key: "alerts",
    title: "Project alerts",
    description: "Team and important workspace activity.",
  },
];

const accentOptions = [
  { name: "Ocean blue", value: "#356B9A" },
  { name: "Indigo", value: "#5B5BD6" },
  { name: "Teal", value: "#16877A" },
  { name: "Rose", value: "#C04468" },
];

function SettingsPage() {
  const [settings, setSettings] = useState(readSettings);
  const [profileDraft, setProfileDraft] = useState(settings.profile);
  const [profileMessage, setProfileMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [logoutMessage, setLogoutMessage] = useState("");
  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [storageError, setStorageError] = useState("");
  const isDark = settings.appearance.theme === "dark";
  const inputClass = `mt-1 w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#356B9A]/30 ${
    isDark
      ? "border-slate-600 bg-slate-800 text-white placeholder:text-slate-400"
      : "border-slate-200 bg-white text-slate-800 placeholder:text-slate-400"
  }`;
  const cardClass = `rounded-2xl border border-[#B7D2EA] p-5 sm:p-6 ${
    isDark ? "bg-slate-900 text-slate-100" : "bg-[#DCEBFA]/50"
  }`;
  const labelClass = `block text-sm font-medium ${
    isDark ? "text-slate-200" : "text-slate-700"
  }`;

  const updateSettings = (nextSettings) => {
    try {
      saveSettings(nextSettings);
      setSettings(nextSettings);
      setStorageError("");
      return true;
    } catch {
      setStorageError("Your browser could not save this setting. Check storage permissions and try again.");
      return false;
    }
  };

  const handleProfileSave = (event) => {
    event.preventDefault();
    const nextSettings = { ...settings, profile: profileDraft };
    if (updateSettings(nextSettings)) {
      setProfileMessage("Profile settings saved on this device.");
    }
  };

  const handleNotificationChange = (key) => {
    updateSettings({
      ...settings,
      notifications: {
        ...settings.notifications,
        [key]: !settings.notifications[key],
      },
    });
  };

  const handleAppearanceChange = (key, value) => {
    updateSettings({
      ...settings,
      appearance: { ...settings.appearance, [key]: value },
    });
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setProfileMessage("Choose an image file to use as your profile photo.");
      event.target.value = "";
      return;
    }
    if (file.size > 1024 * 1024) {
      setProfileMessage("Profile photos must be 1 MB or smaller.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setProfileDraft((previous) => ({
        ...previous,
        photo: String(reader.result),
      }));
      setProfileMessage("Photo selected. Save changes to apply it.");
    };
    reader.onerror = () => {
      setProfileMessage("The selected photo could not be read. Please try another image.");
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();
    if (!passwords.current || !passwords.next || !passwords.confirm) {
      setPasswordMessage("Complete all password fields before continuing.");
      return;
    }
    if (passwords.next.length < 8) {
      setPasswordMessage("Your new password must be at least 8 characters.");
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setPasswordMessage("The new password and confirmation do not match.");
      return;
    }

    setPasswords({ current: "", next: "", confirm: "" });
    setPasswordMessage("Password fields validated. Saving a password requires account authentication on a backend.");
  };

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#102A4C]">
          Workspace Settings
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Manage your profile and preferences
        </p>
        {storageError && (
          <p role="alert" className="mt-3 text-sm font-medium text-red-600">
            {storageError}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {sections.map(({ title, description, icon: Icon }) => (
          <article key={title} className={cardClass}>
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#356B9A] shadow-sm">
                <Icon size={22} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-[#17385f]">{title}</h3>
                <p className={`mt-1 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  {description}
                </p>

                {title === "Profile Settings" && (
                  <form className="mt-4 space-y-3" onSubmit={handleProfileSave}>
                    <div className="flex items-center gap-3">
                      <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-white text-[#356B9A]">
                        {profileDraft.photo ? (
                          <img
                            src={profileDraft.photo}
                            alt="Profile preview"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <UserRound size={25} />
                        )}
                      </div>
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#B7D2EA] bg-white px-3 py-2 text-sm font-medium text-[#356B9A] hover:bg-[#DCEBFA]">
                        <Upload size={16} />
                        Choose photo
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={handlePhotoChange}
                        />
                      </label>
                    </div>
                    <label className={labelClass}>
                      Name
                      <input
                        className={inputClass}
                        value={profileDraft.name}
                        required
                        maxLength={80}
                        onChange={(event) => {
                          setProfileDraft({ ...profileDraft, name: event.target.value });
                          setProfileMessage("");
                        }}
                      />
                    </label>
                    <label className={labelClass}>
                      Email address
                      <input
                        type="email"
                        className={inputClass}
                        value={profileDraft.email}
                        required
                        onChange={(event) => {
                          setProfileDraft({ ...profileDraft, email: event.target.value });
                          setProfileMessage("");
                        }}
                      />
                    </label>
                    <button
                      type="submit"
                      className="rounded-lg bg-[#356B9A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2D5A82]"
                    >
                      Save changes
                    </button>
                    {profileMessage && (
                      <p role="status" className="text-xs text-[#356B9A]">
                        {profileMessage}
                      </p>
                    )}
                  </form>
                )}

                {title === "Notifications" && (
                  <div className="mt-4 space-y-3">
                    {notificationOptions.map(({ key, title: optionTitle, description: optionDescription }) => (
                      <label
                        key={key}
                        className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#B7D2EA] bg-white/80 p-3"
                      >
                        <span>
                          <span className="block text-sm font-medium text-slate-800">
                            {optionTitle}
                          </span>
                          <span className="mt-0.5 block text-xs text-slate-500">
                            {optionDescription}
                          </span>
                        </span>
                        <input
                          type="checkbox"
                          role="switch"
                          aria-label={optionTitle}
                          checked={settings.notifications[key]}
                          onChange={() => handleNotificationChange(key)}
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className="relative h-6 w-11 shrink-0 rounded-full bg-slate-300 transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-[#356B9A] peer-checked:after:translate-x-5 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#356B9A]"
                        />
                      </label>
                    ))}
                    <p className="text-xs text-slate-500">
                      Preferences are saved on this device and applied to the notification list.
                    </p>
                  </div>
                )}

                {title === "Appearance" && (
                  <div className="mt-4 space-y-4">
                    <fieldset>
                      <legend className={`${labelClass} mb-2`}>Workspace theme</legend>
                      <div className="flex gap-2">
                        {["light", "dark"].map((theme) => (
                          <button
                            key={theme}
                            type="button"
                            aria-pressed={settings.appearance.theme === theme}
                            onClick={() => handleAppearanceChange("theme", theme)}
                            className={`rounded-lg border px-4 py-2 text-sm capitalize ${
                              settings.appearance.theme === theme
                                ? "border-[#356B9A] bg-[#356B9A] text-white"
                                : "border-[#B7D2EA] bg-white text-slate-700"
                            }`}
                          >
                            {theme} theme
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <fieldset>
                      <legend className={`${labelClass} mb-2`}>Accent colour</legend>
                      <div className="flex flex-wrap gap-3">
                        {accentOptions.map(({ name, value }) => (
                          <button
                            key={value}
                            type="button"
                            aria-label={name}
                            aria-pressed={settings.appearance.accent === value}
                            onClick={() => handleAppearanceChange("accent", value)}
                            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white shadow ring-1 ring-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-500"
                            style={{ backgroundColor: value }}
                          >
                            {settings.appearance.accent === value && (
                              <Check size={17} className="text-white" />
                            )}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <p className="text-xs text-slate-500">
                      Your accent colour updates the sidebar and workspace controls.
                    </p>
                  </div>
                )}

                {title === "Security" && (
                  <div className="mt-4">
                    <div className="mb-4 rounded-xl border border-[#B7D2EA] bg-white/80 p-3">
                      <p className="text-sm font-medium text-slate-800">Account security</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Password changes and sign-in protection require a connected authentication service.
                      </p>
                    </div>
                    <form className="space-y-3" onSubmit={handlePasswordSubmit}>
                      {[
                        ["current", "Current password"],
                        ["next", "New password"],
                        ["confirm", "Confirm new password"],
                      ].map(([key, label]) => (
                        <label key={key} className={labelClass}>
                          {label}
                          <input
                            type="password"
                            autoComplete={key === "current" ? "current-password" : "new-password"}
                            className={inputClass}
                            value={passwords[key]}
                            onChange={(event) =>
                              setPasswords({ ...passwords, [key]: event.target.value })
                            }
                          />
                        </label>
                      ))}
                      <button
                        type="submit"
                        className="rounded-lg bg-[#356B9A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2D5A82]"
                      >
                        Validate password change
                      </button>
                    </form>
                    {passwordMessage && (
                      <p role="status" className="mt-2 text-xs text-[#356B9A]">
                        {passwordMessage}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setLogoutMessage("Sign out is unavailable until TaskFlow is connected to an authentication service.")
                      }
                      className="mt-4 rounded-lg border border-[#B7D2EA] bg-white px-4 py-2 text-sm font-semibold text-[#356B9A] hover:bg-[#DCEBFA]"
                    >
                      Log out
                    </button>
                    {logoutMessage && (
                      <p role="status" className="mt-2 text-xs text-[#356B9A]">
                        {logoutMessage}
                      </p>
                    )}
                  </div>
                )}

                {title === "About TaskFlow" && (
                  <dl className="mt-4 space-y-2 rounded-xl border border-[#B7D2EA] bg-white/80 p-3 text-sm">
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-500">Application</dt>
                      <dd className="font-medium text-slate-800">TaskFlow</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-500">Version</dt>
                      <dd className="font-medium text-slate-800">1.0.0</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-500">Product</dt>
                      <dd className="text-right font-medium text-slate-800">
                        Project Management System
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-500">Developed by</dt>
                      <dd className="font-medium text-slate-800">TaskFlow Team</dd>
                    </div>
                  </dl>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SettingsPage;
