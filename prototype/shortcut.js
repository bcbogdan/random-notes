chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: "capture.html" });
});
