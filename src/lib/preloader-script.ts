import { motionLayer } from "./motion-config";

/**
 * Inlined at the top of the page so it runs before first paint. Decides whether this
 * visit gets the loader and marks <html data-preloader="run">, which is what shows the
 * overlay and holds the hero text reveal (CSS in globals.css). If the app script never
 * arrives it gives up after a few seconds, so the page is never left covered.
 */
export const preloaderScript = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem(${JSON.stringify(
  motionLayer.preloader.sessionKey,
)}))return;d.dataset.preloader="run";setTimeout(function(){if(!d.dataset.preloaderJs)d.dataset.preloader="done"},5000)}catch(e){}})()`;
