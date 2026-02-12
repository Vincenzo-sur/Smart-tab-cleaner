# Smart Tab Cleaner - Chrome Extension

## 🎯 What This Extension Does

Smart Tab Cleaner helps you manage your browser tabs efficiently with these features:

- ✅ **Close Duplicate Tabs** - Automatically find and close duplicate tabs
- ✅ **Remove Inactive Tabs** - Close tabs you haven't used in 30+ minutes
- ✅ **Sort Tabs by Domain** - Organize all tabs alphabetically by website
- ✅ **Close Tabs to Right** - Quickly close all tabs to the right of current tab
- ✅ **Real-time Statistics** - See total tabs and duplicate count instantly

## 📦 Files Included

```
tab-cleaner-extension/
├── manifest.json          # Extension configuration
├── popup.html            # User interface
├── popup.css             # Styling
├── popup.js              # Frontend functionality
├── background.js         # Background service worker
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # This file
```

## 🚀 How to Install and Test Locally

### Step 1: Open Chrome Extensions Page
1. Open Google Chrome
2. Type in address bar: `chrome://extensions/`
3. Press Enter

### Step 2: Enable Developer Mode
1. Look at the **top-right corner**
2. Toggle **"Developer mode"** to ON (blue)

### Step 3: Load the Extension
1. Click **"Load unpacked"** button
2. Navigate to and select the `tab-cleaner-extension` folder
3. Click **"Select Folder"**

### Step 4: Test It!
1. Click the extension icon in your toolbar (you may need to pin it)
2. Open several tabs, including some duplicates
3. Try each button to see it work

## 📤 How to Publish to Chrome Web Store

### Before You Start
- You need a Google account
- One-time $5 developer registration fee
- Extension must be tested and working

### Step 1: Register as Developer
1. Go to: https://chrome.google.com/webstore/devconsole/
2. Sign in with your Google account
3. Pay the $5 registration fee (one-time)
4. Accept the Developer Agreement

### Step 2: Create ZIP File
You need to create a ZIP file containing all extension files.

**Windows:**
- Right-click the `tab-cleaner-extension` folder
- Select "Send to" → "Compressed (zipped) folder"

**Mac:**
- Right-click the `tab-cleaner-extension` folder
- Select "Compress tab-cleaner-extension"

**Linux:**
```bash
zip -r tab-cleaner-extension.zip tab-cleaner-extension/
```

**IMPORTANT:** The ZIP should contain the files directly, not a folder within a folder.

### Step 3: Upload to Chrome Web Store
1. In Developer Dashboard, click **"New Item"**
2. Upload your ZIP file
3. Fill in the required information:

**Product Details:**
- Name: Smart Tab Cleaner
- Summary: "Manage browser tabs efficiently - close duplicates, sort by domain"
- Description: (write a detailed description of features)
- Category: Productivity
- Language: English

**Screenshots:**
- Take screenshots of your extension in action
- Size: 1280x800px or 640x400px
- Upload at least 1 screenshot

**Privacy:**
- Permissions Justification:
  - tabs: "Required to access, close, and organize browser tabs"
  - storage: "Required to track tab activity for inactive tab detection"

**Distribution:**
- Visibility: Public
- Regions: All regions
- Pricing: Free

### Step 4: Submit for Review
1. Review all information
2. Click **"Submit for review"**
3. Wait 1-3 days for approval (sometimes up to a week)

### Step 5: After Approval
- You'll receive an email when published
- Extension will be live in Chrome Web Store
- Share the link with others!

## 🔧 How the Extension Works

### manifest.json
- Defines extension name, version, permissions
- Specifies popup HTML and background script
- Lists required permissions (tabs, storage)

### popup.html/css
- Creates the user interface
- Shows statistics and action buttons
- Styled with modern gradient design

### popup.js
- Handles button clicks
- Queries and manipulates tabs
- Shows success/error messages
- Updates statistics in real-time

### background.js
- Runs continuously in the background
- Tracks when each tab is accessed
- Stores timestamps in local storage
- Cleans up data when tabs close

## 🔄 How to Update Your Extension

When you make changes:

1. **Update version** in manifest.json:
   ```json
   "version": "1.0.1"  // Increment from 1.0.0
   ```

2. **Create new ZIP** with updated files

3. **Upload to Dashboard:**
   - Go to Developer Dashboard
   - Click your extension
   - Upload updated package
   - Submit for review

4. Users will automatically get the update within a few hours

## 💡 Understanding the Code

### Closing Duplicate Tabs
```javascript
// Creates a map of URLs to track duplicates
const urlMap = new Map();
tabs.forEach(tab => {
  if (urlMap.has(tab.url)) {
    // Mark for closure (duplicate)
    tabsToClose.push(tab.id);
  } else {
    // First occurrence
    urlMap.set(tab.url, tab);
  }
});
```

### Tracking Inactive Tabs
```javascript
// Background script stores timestamp when tab is accessed
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  await chrome.storage.local.set({
    [`tab_${tabId}`]: { lastAccessed: Date.now() }
  });
});
```

### Sorting by Domain
```javascript
// Extracts domain from URL and groups tabs
const url = new URL(tab.url);
const domain = url.hostname; // e.g., "google.com"
```

## 🐛 Troubleshooting

### Extension doesn't load
- Check console for errors: chrome://extensions/ → Details → Errors
- Verify manifest.json is valid JSON
- Make sure all file paths are correct

### Buttons don't work
- Right-click popup → Inspect → Check Console
- Verify permissions in manifest.json
- Test with console.log() statements

### Can't create ZIP
- Make sure manifest.json is in the root
- Don't include hidden files (.DS_Store, .git)
- File structure should be: ZIP → manifest.json (not ZIP → folder → manifest.json)

## 📚 Additional Resources

- **Chrome Extension Docs**: https://developer.chrome.com/docs/extensions/
- **Manifest V3 Guide**: https://developer.chrome.com/docs/extensions/mv3/intro/
- **Developer Dashboard**: https://chrome.google.com/webstore/devconsole/
- **Web Store Policies**: https://developer.chrome.com/docs/webstore/program-policies/

## ✅ Pre-Publishing Checklist

Before submitting to Chrome Web Store:

- [ ] Extension works perfectly in testing
- [ ] No console errors
- [ ] All features tested thoroughly
- [ ] Version number is correct
- [ ] Icons are high quality
- [ ] ZIP file created properly
- [ ] Store listing written
- [ ] Screenshots captured
- [ ] Privacy policy (if needed)
- [ ] Developer account registered

## 🎉 Success Tips

1. **Test thoroughly** - Try all features multiple times
2. **Clear descriptions** - Help users understand what it does
3. **Good screenshots** - Show the extension in action
4. **Respond to reviews** - Engage with users
5. **Update regularly** - Fix bugs and add features
6. **Be patient** - Building users takes time

## 📧 Support

If you have questions:
- Read the Chrome Extension documentation
- Check Stack Overflow for common issues
- Join Chrome Extension developer forums
- Review Chrome Web Store policies

---

**Good luck with your extension! 🚀**

Created with ❤️ for learning and productivity
