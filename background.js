chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // ページの読み込みが完了し、URLが対象のものであるかを確認
  if (changeInfo.status === 'complete' && tab.url && tab.url.startsWith('https://gemini.google.com/app?q=')) {
    chrome.scripting.executeScript({
      target: { tabId: tabId },
      files: ['content.js']
    });
  }
});