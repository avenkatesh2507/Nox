document.getElementById("toggle").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      if (!document.body.dataset.darkMode) {
          document.body.style.backgroundColor = "#181818";
          document.body.style.color = "#f1f1f1";
          document.body.dataset.darkMode = "true";
       
          Array.from(document.querySelectorAll('*')).forEach(el => {
           el.style.backgroundColor = "#181818";
           el.style.color = "#f1f1f1";
          });
      } else {
          document.body.style.backgroundColor = "";
          document.body.style.color = "";
          document.body.dataset.darkMode = "";
          Array.from(document.querySelectorAll('*')).forEach(el => {
           el.style.backgroundColor = "";
           el.style.color = "";
          });
      }
    }
  });
});