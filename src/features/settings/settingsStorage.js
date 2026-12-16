export const settingsChangedEvent = "taskflow-settings-changed";

export const defaultSettings = {
  profile: {
    name: "Admin",
    email: "admin@taskflow.app",
    photo: "",
  },
  notifications: {
    taskUpdates: true,
    reminders: true,
    alerts: true,
  },
  appearance: {
    theme: "light",
    accent: "#356B9A",
  },
};

export function readSettings() {
  const serializedSettings = window.localStorage.getItem("taskflow-settings");

  if (!serializedSettings) {
    return defaultSettings;
  }

  try {
    const savedSettings = JSON.parse(serializedSettings);
    return {
      profile: { ...defaultSettings.profile, ...savedSettings.profile },
      notifications: {
        ...defaultSettings.notifications,
        ...savedSettings.notifications,
      },
      appearance: { ...defaultSettings.appearance, ...savedSettings.appearance },
    };
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(settings) {
  window.localStorage.setItem("taskflow-settings", JSON.stringify(settings));
  window.dispatchEvent(new Event(settingsChangedEvent));
}
