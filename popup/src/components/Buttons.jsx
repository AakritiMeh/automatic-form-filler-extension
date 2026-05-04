

/* global chrome */
import { getProfile } from "../utils/storage";

// This function is serialised by Chrome's scripting API and executed
// inside the page context (NOT in the extension context).
// handleFillRequest is defined by content.js which is injected first.
/* global handleFillRequest */
function pageContextFill(profile) {
  // eslint-disable-next-line no-undef
  if (typeof handleFillRequest === "function") {
    // eslint-disable-next-line no-undef
    handleFillRequest(profile);
  } else {
    alert("Form Filler: helpers not loaded yet.\nPlease refresh the page and try again.");
  }
}

export default function Buttons() {
  async function autofill() {
    try {
      const profile = await getProfile();

      if (!profile) {
        alert("No profile saved yet.\nPlease fill in and save your profile first.");
        return;
      }

      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });

      if (!tab?.id) {
        alert("Could not detect the active tab.");
        return;
      }

      // Block chrome:// internal pages upfront
      if (
        tab.url?.startsWith("chrome://") ||
        tab.url?.startsWith("chrome-extension://") ||
        tab.url?.startsWith("edge://") ||
        tab.url?.startsWith("about:")
      ) {
        alert(
          "Auto Form Filler cannot run on browser internal pages.\n\nNavigate to a real website form and try again."
        );
        return;
      }

      // Step 1: Inject content.js — defines handleFillRequest in page context
      try {
        await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ["content.js"],
        });
      } catch (injectErr) {
        alert(
          "Could not inject into this page.\n\n" +
            "Common causes:\n" +
            "• The page is a PDF\n" +
            "• Strict Content Security Policy\n" +
            "• Extension lacks permission for this URL\n\n" +
            "Try refreshing the page, then click Autofill again."
        );
        return;
      }

      // Step 2: Call handleFillRequest directly — no sendMessage, no race conditions
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: pageContextFill,
        args: [profile],
      });
    } catch (err) {
      console.error("Autofill error:", err);
      const msg = err.message || "";
      if (msg.includes("Cannot access") || msg.includes("Missing host permission")) {
        alert(
          "Permission denied for this page.\n\n" +
            "Go to: Manage Extensions → Auto Form Filler → Site Access → All sites."
        );
      } else if (msg.includes("No tab with id")) {
        alert("The tab was closed before autofill could run. Please try again.");
      } else {
        alert("Autofill failed: " + msg);
      }
    }
  }

  return (
    <button
      onClick={autofill}
      style={{
        width: "100%",
        padding: "10px",
        background: "#4F46E5",
        color: "#fff",
        border: "none",
        borderRadius: 8,
        fontSize: 14,
        fontWeight: 600,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
      }}
    >
      ⚡ Autofill This Form
    </button>
  );
}