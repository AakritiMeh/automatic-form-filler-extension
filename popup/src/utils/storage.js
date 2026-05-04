/* global chrome */

const STORAGE_KEY = "userData";

// ✅ Save structured profile
export async function saveProfile(profile) {
  const data = {
    version: "1.0",
    profile,
  };

  await chrome.storage.local.set({ [STORAGE_KEY]: data });
}

// ✅ Get only profile
export async function getProfile() {
  const result = await chrome.storage.local.get(STORAGE_KEY);

  if (!result[STORAGE_KEY]) return null;

  return result[STORAGE_KEY].profile;
}

// ✅ Get full raw data (for export)
export async function getRawData() {
  const result = await chrome.storage.local.get(STORAGE_KEY);
  return result[STORAGE_KEY] || null;
}

// ✅ Set full raw data (for import)
export async function setRawData(data) {
  await chrome.storage.local.set({ [STORAGE_KEY]: data });
}
