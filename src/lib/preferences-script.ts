import { dictionaries, locales } from "@/i18n/dictionaries";

export const THEME_KEY = "theme";
export const LOCALE_KEY = "locale";

const htmlLangs = Object.fromEntries(locales.map((l) => [l, dictionaries[l].htmlLang]));

/**
 * Runs in <head> before the page paints, so the saved theme and
 * language are applied without a flash. With no saved theme, it
 * follows the system setting.
 */
export const preferencesScript = `(function(){try{
var t=localStorage.getItem("${THEME_KEY}");
if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}
document.documentElement.dataset.theme=t;
var l=localStorage.getItem("${LOCALE_KEY}");
var m=${JSON.stringify(htmlLangs)};
if(m[l]){document.documentElement.lang=m[l];}
}catch(e){document.documentElement.dataset.theme="dark";}})();`;
