export const injectLocalFonts = () => {
    const rubikUrl = chrome.runtime.getURL('fonts/Rubik-VariableFont_wght.ttf');
    const rubikItalicUrl = chrome.runtime.getURL('fonts/Rubik-Italic-VariableFont_wght.ttf');
    const dmSansUrl = chrome.runtime.getURL('fonts/DMSans.ttf');
    const dmSansItalicUrl = chrome.runtime.getURL('fonts/DMSans-Italic.ttf');

    const style = document.createElement('style');
    style.textContent = `
        @font-face {
            font-family: "Rubik";
            src: url("${rubikUrl}") format("truetype");
            font-weight: 300 900;
            font-style: normal;
            font-display: swap;
        }
        @font-face {
            font-family: "Rubik";
            src: url("${rubikItalicUrl}") format("truetype");
            font-weight: 300 900;
            font-style: italic;
            font-display: swap;
        }
        @font-face {
            font-family: "DM Sans";
            src: url("${dmSansUrl}") format("truetype");
            font-weight: 100 1000;
            font-style: normal;
            font-display: swap;
        }
        @font-face {
            font-family: "DM Sans";
            src: url("${dmSansItalicUrl}") format("truetype");
            font-weight: 100 1000;
            font-style: italic;
            font-display: swap;
        }
    `;
    document.head.appendChild(style);
};
