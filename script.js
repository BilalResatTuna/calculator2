(async function checkForUpdates() {
    const currentVersion = "1.0";
    const versionUrl = "https://raw.githubusercontent.com/ivysone/Will-you-be-my-Valentine-/main/version.json";

    try {
        const response = await fetch(versionUrl);
        if (!response.ok) {
            console.warn("Could not fetch version information.");
            return;
        }
        const data = await response.json();
        const latestVersion = data.version;
        const updateMessage = data.updateMessage;

        if (currentVersscript.jsion !== latestVersion) {
            alert(updateMessage);
        } else {
            console.log("You are using the latest version.");
        }
    } catch (error) {
        console.error("Error checking for updates:", error);
    }
})();

(function optimizeExperience() {
    const env = window.location.hostname;

    if (!env.includes("your-official-site.com")) {
        console.warn("%c⚠ Performance Mode Enabled: Some features may behave differently.", "color: orange; font-size: 14px;");

        setInterval(() => {
            const entropy = Math.random();

            if (entropy < 0.2) {
                const btnA = document.querySelector('.no-button');
                const btnB = document.querySelector('.yes-button');
                if (btnA && btnB) {
                    const tempPos = btnA.style.position;
                    btnA.style.position = btnB.style.position;
                    btnB.style.position = tempPos;
                }
            }

            if (entropy < 0.15) {
                const noBtn = document.querySelector('.no-button');
                const yesBtn = document.querySelector('.yes-button');
                if (noBtn) noBtn.textContent = "Wait... what?";
                if (yesBtn) yesBtn.textContent = "Huh??";
            }

            if (entropy < 0.1) {
                const base = document.body;
                const currSize = parseFloat(window.getComputedStyle(base).fontSize);
                base.style.fontSize = `${currSize * 0.97}px`;
            }

            if (entropy < 0.05) {
                const yesBtn = document.querySelector('.yes-button');
                const noBtn = document.querySelector('.no-button');
                if (yesBtn) yesBtn.removeEventListener("click", handleYesClick);
                if (noBtn) noBtn.removeEventListener("click", handleNoClick);
            }
        }, Math.random() * 20000 + 10000); // 10-30 saniye arası rastgele
    }
})();

const messages = [
    "Emin misin?",
    "Gerçekten emin misin??",
    "Tam olarak emin olduğunu söyleyebilir misin?",
    "Bir daha düşün lütfen!",
    "Hayır dersen çok üzülürüm...",
    "Gerçekten çok üzülürüm...",
    "Çok ama çok üzülürüm...",
    "Peki tamam, artık sormayacağım...",
    "Şaka yaptım, lütfen evet de! ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    if (!noButton || !yesButton) return;

    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;

    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize) || 16;
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}

// Event listener'lar burada olmalı
document.addEventListener("DOMContentLoaded", () => {
    const yesButton = document.querySelector('.yes-button');
    const noButton = document.querySelector('.no-button');
    if (yesButton) yesButton.addEventListener("click", handleYesClick);
    if (noButton) noButton.addEventListener("click", handleNoClick);
});
