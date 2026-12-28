// Asks for the Fermax sign-in and hands it, encrypted, to the watch that opened this page.
// Nothing is stored, and nothing is sent except through the redirect to the watch.

import { encryptForWatch, importWatchKey } from "./signin-crypto.js";
import { textsFor } from "./signin-texts.js";

// Wear OS's own return addresses: the phone's watch app picks these up and passes the answer to the
// FermaxWear app on the watch. Never redirect anywhere else, whatever the page's address asks for.
const RETURN_ADDRESSES = ["https://wear.googleapis.com/3p_auth/", "https://wear.googleapis-cn.com/3p_auth/"]
  .flatMap((prefix) => [`${prefix}com.kashamlg.fermaxwear`, `${prefix}com.kashamlg.fermaxwear.debug`]);

const form = document.getElementById("form");
const message = document.getElementById("message");
const button = form.querySelector("button");

const { language, texts } = textsFor(navigator.languages ?? [navigator.language]);
document.documentElement.lang = language;
document.documentElement.dir = ["ar", "he"].includes(language) ? "rtl" : "ltr";
for (const element of document.querySelectorAll("[data-text]")) {
  element.textContent = texts[element.dataset.text];
}

function show(text) {
  message.textContent = text;
  message.hidden = false;
}

async function start() {
  const query = new URLSearchParams(location.search);
  const returnAddress = query.get("redirect_uri");
  // Inside another site's frame, someone else could be drawing over the form.
  if (window.top !== window.self || !RETURN_ADDRESSES.includes(returnAddress)) throw new Error("Bad address");
  const watchKey = await importWatchKey(query.get("watch_key") ?? "");
  // The phone's watch app adds a state to this page's address, naming the app that the return address
  // must hand the answer to. Without it, "Allow" there opens an app most phones don't have.
  const state = query.has("state") ? { state: query.get("state") } : {};

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    button.disabled = true;
    try {
      const code = await encryptForWatch(watchKey, form.email.value.trim(), form.password.value);
      form.reset();
      form.hidden = true;
      show(texts.sent);
      location.assign(`${returnAddress}?${new URLSearchParams({ code, ...state })}`);
    } catch {
      button.disabled = false;
      show(texts.failed);
    }
  });
  form.hidden = false;
}

start().catch(() => show(texts.failed));
