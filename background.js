// Create the context menu when the extension is installed
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
      id: "getHexCode",
      title: "Get HEX Code",
      contexts: ["all"],
    });
  });
  
  // Handle right-click context menu selection
  chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === "getHexCode") {
      chrome.tabs.sendMessage(tab.id, { action: "getHexCode" }, (response) => {
        if (chrome.runtime.lastError) {
        //   console.error(chrome.runtime.lastError.message);
        } else if (response) {
          console.log("HEX Code:", response.hex);
        }
      });
    }
  });
  