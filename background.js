// Track when tabs are accessed
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tabId = activeInfo.tabId;
  const timestamp = Date.now();
  
  await chrome.storage.local.set({
    [`tab_${tabId}`]: {
      lastAccessed: timestamp
    }
  });
});

// Track when tabs are updated
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete') {
    const timestamp = Date.now();
    
    await chrome.storage.local.set({
      [`tab_${tabId}`]: {
        lastAccessed: timestamp
      }
    });
  }
});

// Clean up storage when tabs are closed
chrome.tabs.onRemoved.addListener(async (tabId) => {
  await chrome.storage.local.remove([`tab_${tabId}`]);
});

// Initialize extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('Smart Tab Cleaner extension installed!');
});
