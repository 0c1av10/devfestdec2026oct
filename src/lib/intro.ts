export const INTRO_KEY = "df26-intro";

/** Runs before first paint: plays the home intro once per tab session, never with reduced motion. */
export const INTRO_BOOT = `try{if(!sessionStorage.getItem("${INTRO_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.intro="play";sessionStorage.setItem("${INTRO_KEY}","1")}}catch(e){/* storage unavailable: skip the intro */}`;
