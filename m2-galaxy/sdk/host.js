// The SDK host page's loader (host.html). The phone frames this page with a
// one-time id in its address; this page says it is ready, and the phone
// answers with the app's address and origin. The app's frame is made with
// spike S3's sandbox flags and permissions policy. From then on:
// - a message from the app's frame, from the app's origin, goes to the phone;
// - a message from the phone goes to the app's frame, for the app's origin only.
// Anything else is dropped. Only the phone's first answer is taken.
(function () {
  "use strict";
  var CHANNEL = "elara-sdk-host";
  var SANDBOX = "allow-scripts allow-same-origin allow-forms";
  var ALLOW =
    "camera 'none'; microphone 'none'; geolocation 'none'; display-capture 'none'; clipboard-read 'none'; clipboard-write 'none'";
  var id = location.hash.slice(1);
  var frame = null;
  var origin = null;
  var originOf = function (url) {
    try {
      return new URL(url).origin;
    } catch {
      return null;
    }
  };
  var toPhone = function (type, extra) {
    var m = { channel: CHANNEL, id: id, type: type };
    for (var k in extra) m[k] = extra[k];
    window.parent.postMessage(m, "*");
  };
  window.addEventListener("message", function (event) {
    if (frame && event.source === frame.contentWindow) {
      if (event.origin !== origin) return;
      toPhone("app", { data: event.data });
      return;
    }
    if (event.source !== window.parent) return;
    var d = event.data;
    if (!d || d.channel !== CHANNEL || d.id !== id) return;
    if (d.type === "load" && !frame) {
      if (typeof d.url !== "string" || typeof d.origin !== "string") return;
      // The app is served from its own origin, never this page's (spike S3).
      if (originOf(d.url) !== d.origin || d.origin === location.origin) {
        toPhone("failed", {});
        return;
      }
      origin = d.origin;
      frame = document.createElement("iframe");
      frame.setAttribute("sandbox", SANDBOX);
      frame.setAttribute("allow", ALLOW);
      frame.setAttribute("referrerpolicy", "no-referrer");
      frame.setAttribute("title", typeof d.title === "string" ? d.title : "App");
      frame.addEventListener("load", function () {
        toPhone("loaded", {});
      });
      frame.src = d.url;
      document.body.appendChild(frame);
      return;
    }
    if (d.type === "send" && frame && frame.contentWindow) {
      frame.contentWindow.postMessage(d.data, origin);
      return;
    }
    if (d.type === "focus" && frame) frame.focus();
  });
  toPhone("ready", {});
})();
