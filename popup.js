document.addEventListener('DOMContentLoaded', async () => {
    // 1. UI Elements
    const totalTabsEl = document.getElementById('total-tabs');
    const dupeCountEl = document.getElementById('dupe-count');
    const reviewArea = document.getElementById('duplicate-review-area');
    const dupeListContainer = document.getElementById('duplicate-list');
    const selectAllCheckbox = document.getElementById('select-all-dupes');
    
    let tabs = [];
    let duplicatesToClose = [];

    // 2. Advanced Detection Engine
    const detectDuplicates = (allTabs) => {
        const seen = new Map();
        const dupes = [];

        allTabs.forEach(tab => {
            // Clean URL to ignore tracking parameters/hashes
            const cleanUrl = tab.url.split('#')[0].split('?')[0];
            // Multi-factor key: URL + Page Title
            const key = `${cleanUrl}|${tab.title}`;

            if (seen.has(key)) {
                const existingTab = seen.get(key);
                // Smart Logic: Keep the tab that was accessed most recently
                if (tab.lastAccessed > existingTab.lastAccessed) {
                    dupes.push(existingTab);
                    seen.set(key, tab);
                } else {
                    dupes.push(tab);
                }
            } else {
                seen.set(key, tab);
            }
        });
        return dupes;
    };

    // 3. Update Dashboard
    const updateDashboard = async () => {
        tabs = await chrome.tabs.query({ currentWindow: true });
        duplicatesToClose = detectDuplicates(tabs);
        
        if (totalTabsEl) totalTabsEl.textContent = tabs.length;
        if (dupeCountEl) dupeCountEl.textContent = duplicatesToClose.length;
    };

    await updateDashboard();

    // 4. Scan for Duplicates Action
    document.getElementById('close-dupes').onclick = () => {
        if (duplicatesToClose.length === 0) {
            alert("No duplicates found!");
            return;
        }

        // Show Review Area
        reviewArea.style.display = 'block';
        dupeListContainer.innerHTML = '';

        duplicatesToClose.forEach(tab => {
            const item = document.createElement('div');
            item.className = 'duplicate-item';
            item.style = "display: flex; align-items: center; gap: 10px; padding: 8px; border-bottom: 1px solid var(--border-color);";
            
            const favIcon = tab.favIconUrl ? `<img src="${tab.favIconUrl}" width="16" height="16">` : '📄';
            
            item.innerHTML = `
                <input type="checkbox" class="dupe-check" checked data-id="${tab.id}">
                ${favIcon}
                <div style="overflow: hidden; white-space: nowrap; text-overflow: ellipsis; flex-grow: 1;">
                    <div style="font-size: 13px; font-weight: 500;">${tab.title}</div>
                    <div style="font-size: 10px; color: var(--text-sub);">${tab.url}</div>
                </div>
            `;
            dupeListContainer.appendChild(item);
        });
    };

    // 5. Select All Toggle
    if (selectAllCheckbox) {
        selectAllCheckbox.onchange = (e) => {
            const checks = document.querySelectorAll('.dupe-check');
            checks.forEach(c => c.checked = e.target.checked);
        };
    }

    // 6. Confirm and Delete Action
    document.getElementById('confirm-close-dupes').onclick = async () => {
        const selectedChecks = document.querySelectorAll('.dupe-check:checked');
        const idsToClose = Array.from(selectedChecks).map(cb => parseInt(cb.getAttribute('data-id')));

        if (idsToClose.length > 0) {
            await chrome.tabs.remove(idsToClose);
            reviewArea.style.display = 'none';
            await updateDashboard(); // Refresh stats
            alert(`${idsToClose.length} tabs closed.`);
        }
    };

    // 7. Sort by Domain Logic
    document.getElementById('sort-domain').onclick = async () => {
        const currentTabs = await chrome.tabs.query({ currentWindow: true });
        const sorted = [...currentTabs].sort((a, b) => {
            try {
                const hostA = new URL(a.url).hostname.replace('www.', '');
                const hostB = new URL(b.url).hostname.replace('www.', '');
                return hostA.localeCompare(hostB);
            } catch (e) { return 0; }
        });

        for (let i = 0; i < sorted.length; i++) {
            await chrome.tabs.move(sorted[i].id, { index: i });
        }
    };

    // 8. Smart Grouping
    document.getElementById('group-tabs').onclick = async () => {
        const categories = {
            "Social": ["instagram.com", "facebook.com", "linkedin.com", "x.com"],
            "Coding": ["leetcode.com", "github.com", "stackoverflow.com"],
            "AI Tools": ["chatgpt.com", "gemini.google.com", "claude.ai"],
            "Education": ["coursera.org", "vtop.vit.ac.in"]
        };

        for (const [name, domains] of Object.entries(categories)) {
            const targetIds = tabs
                .filter(t => domains.some(domain => t.url.includes(domain)))
                .map(t => t.id);

            if (targetIds.length > 0) {
                const group = await chrome.tabs.group({ tabIds: targetIds });
                await chrome.tabGroups.update(group, { title: name });
            }
        }
    };
    document.getElementById('check-security').onclick = async (e) => {
    const suspiciousList = document.getElementById('suspicious-list');
    const reportArea = document.getElementById('security-report');
    const tabs = await chrome.tabs.query({ currentWindow: true });
    
    suspiciousList.innerHTML = ''; // Clear previous results
    let foundThreats = false;

    // A list of common patterns found in malicious/phishing domains
    const suspiciousKeywords = ["verify-", "login-update", "secure-account", "bit.ly", "tinyurl.com"];

    for (const tab of tabs) {
        const url = new URL(tab.url);
        const domain = url.hostname;

        // 1. Basic Check: Search for suspicious keywords or unusual TLDs (.top, .xyz)
        const isKeywordSus = suspiciousKeywords.some(keyword => domain.includes(keyword));
        const isTldSus = domain.endsWith('.top') || domain.endsWith('.xyz') || domain.endsWith('.click');

        if (isKeywordSus || isTldSus) {
            foundThreats = true;
            const item = document.createElement('div');
            item.innerHTML = `⚠️ <strong>${domain}</strong><br><span style="font-size:10px;">Reason: Unusual naming or domain extension.</span>`;
            item.style.marginBottom = "8px";
            suspiciousList.appendChild(item);
        }
    }

    if (foundThreats) {
        reportArea.style.display = 'block';
    } else {
        alert("All domains appear safe!");
    }
};
});