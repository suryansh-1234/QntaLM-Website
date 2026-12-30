document.addEventListener("DOMContentLoaded", () => {
    const downloadButton = document.getElementById("download-button");

    if (!downloadButton) return;

    downloadButton.addEventListener("click", (event) => {
        const downloadUrl = downloadButton.getAttribute("href");

        if (!downloadUrl || downloadUrl === "#") {
            event.preventDefault();
            alert("The QntaLM APK release is not available yet.");
        }
    });
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(registration => {
                console.log(
                    "QntaLM service worker registered:",
                    registration.scope
                );
            })
            .catch(error => {
                console.error(
                    "Service worker registration failed:",
                    error
                );
            });
    });
}
