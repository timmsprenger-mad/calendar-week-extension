function getIsoWeek(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

function updateBadge() {
  const week = getIsoWeek(new Date());
  chrome.action.setBadgeText({ text: String(week) });
  chrome.action.setBadgeBackgroundColor({ color: "#3a5ba0" });
  chrome.action.setTitle({ title: `Calendar week ${week}` });
}

chrome.runtime.onInstalled.addListener(() => {
  updateBadge();
  chrome.alarms.create("refresh-week", { periodInMinutes: 60 });
});

chrome.runtime.onStartup.addListener(updateBadge);

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "refresh-week") updateBadge();
});
