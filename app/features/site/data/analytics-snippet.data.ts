import { ANALYTICS_HOSTS, ANALYTICS_ORIGIN } from "./analytics.data";

const HIT_PATH = "/hello";
const SCRIPT_PATH = "/hello.js";

export const ANALYTICS_SNIPPET: string | undefined = ANALYTICS_ORIGIN
  ? `(function () {
  if (${JSON.stringify(ANALYTICS_HOSTS)}.indexOf(location.hostname) < 0) return;
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;
  window.goatcounter = {
    no_onload: true,
    path: function () { return location.host.replace(/^www\\./, "") + location.pathname },
  };
  function load() {
    var s = document.createElement("script");
    s.async = true;
    s.dataset.goatcounter = ${JSON.stringify(`${ANALYTICS_ORIGIN}${HIT_PATH}`)};
    s.src = ${JSON.stringify(`${ANALYTICS_ORIGIN}${SCRIPT_PATH}`)};
    s.onload = function () { window.goatcounter.count(); };
    document.head.appendChild(s);
  }
  if (document.readyState === "complete") load();
  else window.addEventListener("load", load);
})();`
  : undefined;
