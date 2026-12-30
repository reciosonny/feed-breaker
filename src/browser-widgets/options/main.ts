import { mount } from 'svelte';
import '../../app.css';
import App from './App.svelte';
import { injectLocalFonts } from '$lib/injectLocalFonts';

injectLocalFonts();

const target = document.getElementById('appOptions');

if (target) {
    mount(App, { target });
}
