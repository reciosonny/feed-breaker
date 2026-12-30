import { mount } from 'svelte';
import dayjs from 'dayjs';
import appCss from './app.css?inline';
import styleCss from './style.scss?inline';
import App from './App.svelte'

import { injectReelsEradicator } from './lib/injectReelsEradicator';
import { getChromeStorage } from '$lib/chromeStorage';
import { injectLocalFonts } from '$lib/injectLocalFonts';
import { settingStore } from './store/settings.svelte';

injectLocalFonts();

const injectReelsEraticatorFn = async () => {
    const disableDuration = await getChromeStorage('DISABLE_DURATION');
    const currentDateTime = dayjs().valueOf();
    
    const disableReelBlock = disableDuration > currentDateTime || disableDuration === 'forever';

    settingStore.setDisableUIBlocker(disableReelBlock);

    if (!disableReelBlock) {
        injectReelsEradicator();
    } else {
        // TODO: Set localstorage default values here...
    }
}

injectReelsEraticatorFn();

// Create Shadow DOM host for CSS isolation from the site's styles
const host = document.createElement('div');
host.id = 'feed-breaker-host';
host.style.cssText = 'position: fixed; z-index: 99999; top: 0; left: 0; width: 0; height: 0; overflow: visible; pointer-events: none;';
document.body.appendChild(host);

const shadowRoot = host.attachShadow({ mode: 'open' });

const sheet = new CSSStyleSheet();
sheet.replaceSync(appCss + styleCss);
shadowRoot.adoptedStyleSheets = [sheet];

const container = document.createElement('div');
shadowRoot.appendChild(container);

mount(App, { target: container });
