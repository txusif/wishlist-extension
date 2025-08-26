import { storage } from "../utils/storage";

// Handle extension installation
chrome.runtime.onInstalled.addListener((details) => {
  console.log("Wishlist Aggregator extension installed");

  if (details.reason === "install") {
    // Set default settings on install
    storage.set("userPreferences", {
      defaultCategory: "Electronics",
      defaultPriority: "Medium",
    });

    // Open welcome page or instructions
    chrome.tabs.create({
      url: "https://your-wishlist-app.com/extension-welcome",
    });
  }
});

// Listen for authentication messages from web app
chrome.runtime.onMessageExternal.addListener(
  (request, sender, sendResponse) => {
    console.log("External message received:", request);

    if (request.action === "setSession") {
      storage
        .set("session", request.session)
        .then(() => {
          console.log("Session stored successfully");
          sendResponse({ success: true });
        })
        .catch((error) => {
          console.error("Error storing session:", error);
          sendResponse({ success: false, error: error.message });
        });
      return true; // Keep message channel open for async response
    }

    if (request.action === "clearSession") {
      storage
        .remove("session")
        .then(() => {
          console.log("Session cleared successfully");
          sendResponse({ success: true });
        })
        .catch((error) => {
          console.error("Error clearing session:", error);
          sendResponse({ success: false, error: error.message });
        });
      return true;
    }
  }
);

// Handle tab updates to show extension availability
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url) {
    try {
      const url = new URL(tab.url);
      const hostname = url.hostname;

      // List of supported sites
      const supportedSites = [
        "amazon.in",
        "amazon.com",
        "flipkart.com",
        "myntra.com",
        "ajio.com",
        "nykaa.com",
      ];

      const isSupported = supportedSites.some((site) =>
        hostname.includes(site)
      );

      if (isSupported) {
        // Show green badge when on supported site
        chrome.action.setBadgeText({ text: "✓", tabId });
        chrome.action.setBadgeBackgroundColor({ color: "#10b981", tabId });
        chrome.action.setTitle({
          title: "Wishlist Aggregator - Click to add product",
          tabId,
        });
      } else {
        // Clear badge when not on supported site
        chrome.action.setBadgeText({ text: "", tabId });
        chrome.action.setTitle({
          title: "Wishlist Aggregator - Site not supported",
          tabId,
        });
      }
    } catch (error) {
      console.error("Error processing tab update:", error);
    }
  }
});

// Handle extension icon click
chrome.action.onClicked.addListener((tab) => {
  // This is handled by the popup, but we can add fallback logic here
  console.log("Extension icon clicked on tab:", tab.url);
});

// Handle storage changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  console.log("Storage changed:", changes, "in namespace:", namespace);

  // Notify all tabs about session changes
  if (changes.session) {
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach((tab) => {
        if (tab.id) {
          chrome.tabs
            .sendMessage(tab.id, {
              action: "sessionChanged",
              session: changes.session.newValue,
            })
            .catch(() => {
              // Ignore errors for tabs without content scripts
            });
        }
      });
    });
  }
});

// Periodic cleanup of old data
chrome.alarms.create("cleanup", { periodInMinutes: 60 });

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "cleanup") {
    // Perform periodic cleanup tasks
    console.log("Running periodic cleanup...");

    // Clean up old sessions (older than 30 days)
    storage.get("session").then((session) => {
      if (session && session.expires_at) {
        const expiresAt = new Date(session.expires_at);
        const now = new Date();

        if (expiresAt < now) {
          console.log("Clearing expired session");
          storage.remove("session");
        }
      }
    });
  }
});

// Handle context menu (optional)
chrome.contextMenus.create({
  id: "addToWishlist",
  title: "Add to Wishlist",
  contexts: ["page", "selection", "image"],
  documentUrlPatterns: [
    "*://*.amazon.in/*",
    "*://*.amazon.com/*",
    "*://*.flipkart.com/*",
    "*://*.myntra.com/*",
  ],
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "addToWishlist" && tab?.id) {
    // Open popup or trigger product detection
    chrome.action.openPopup();
  }
});

// Export for testing
export {};
