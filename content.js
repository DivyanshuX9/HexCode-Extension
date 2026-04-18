let lastMousePosition = { x: 0, y: 0 };

document.addEventListener("mousemove", (event) => {
  lastMousePosition = { x: event.clientX, y: event.clientY };
});

function rgbToHex(r, g, b) {
  return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
}

function getVisibleBgColor(element) {
  while (element) {
    const bg = getComputedStyle(element).backgroundColor;
    const match = bg.match(/\d+/g);
    if (match && !(match[0] == 0 && match[1] == 0 && match[2] == 0 && (match[3] === "0" || bg.includes("rgba(0, 0, 0, 0)")))) {
      return match.map(Number);
    }
    element = element.parentElement;
  }
  return [255, 255, 255]; // fallback to white
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.textContent = message;
  Object.assign(toast.style, {
    position: "fixed", bottom: "20px", right: "20px", background: "#333",
    color: "#fff", padding: "10px 16px", borderRadius: "6px",
    fontSize: "14px", zIndex: 999999, opacity: "1",
    transition: "opacity 0.5s ease"
  });
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = "0"; }, 2000);
  setTimeout(() => toast.remove(), 2500);
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "getHexCode") {
    const element = document.elementFromPoint(lastMousePosition.x, lastMousePosition.y);
    if (!element) { sendResponse({ success: false }); return; }

    const rgb = getVisibleBgColor(element);
    const hex = rgbToHex(rgb[0], rgb[1], rgb[2]);

    navigator.clipboard.writeText(hex).then(() => {
      showToast(`Copied: ${hex}`);
      sendResponse({ success: true, hex });
    }).catch(() => sendResponse({ success: false }));

    return true; // keep message channel open for async response
  }
});
