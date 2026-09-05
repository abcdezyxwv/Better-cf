const SCRIPTS = [
  {
    id: "codeforces",
    matches: [
      "*://codeforces.com/*",
      "*://mirror.codeforces.com/*",
      "*://m1.codeforces.com/*",
      "*://m2.codeforces.com/*",
      "*://m3.codeforces.com/*",
      "*://codeforces.ru/*",
    ],
    css: ["styles/codeforces.css"],
    runAt: "document_start",
  },
  {
    id: "polygon",
    matches: ["*://polygon.codeforces.com/*", "*://polygon.lksh.ru/*"],
    css: ["styles/polygon.css"],
    runAt: "document_start",
  },
];

async function isEnabled() {
  const { enabled } = await chrome.storage.sync.get({ enabled: true });
  return enabled;
}

async function apply(enabled) {
  const registered = await chrome.scripting.getRegisteredContentScripts();
  if (registered.length) {
    await chrome.scripting.unregisterContentScripts({ ids: registered.map((s) => s.id) });
  }
  if (enabled) await chrome.scripting.registerContentScripts(SCRIPTS);
  await chrome.action.setBadgeText({ text: enabled ? "" : "off" });
  await chrome.action.setBadgeBackgroundColor({ color: "#6b7280" });
}

chrome.runtime.onInstalled.addListener(async () => apply(await isEnabled()));
chrome.runtime.onStartup.addListener(async () => apply(await isEnabled()));

chrome.action.onClicked.addListener(async (tab) => {
  const enabled = !(await isEnabled());
  await chrome.storage.sync.set({ enabled });
  await apply(enabled);
  if (tab?.id) chrome.tabs.reload(tab.id);
});
