// Encrypts the sign-in for one watch. The watch's side is SignInKey.kt in the FermaxWear repository;
// change the two together.
//
// The watch makes a new P-256 key pair for every sign-in and puts the public key in this page's
// address. This page makes its own pair, and both sides derive the same AES-256-GCM key:
//   key    = HKDF-SHA256(ECDH, salt = 32 zero bytes, info = LABEL || watch key || page key)
//   result = base64url(page key (65 bytes) || IV (12 bytes) || ciphertext and tag)

const LABEL = "fermaxwear-signin-v1";
const CURVE = { name: "ECDH", namedCurve: "P-256" };

export function fromBase64Url(text) {
  const binary = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

export function toBase64Url(bytes) {
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function concat(...parts) {
  const all = new Uint8Array(parts.reduce((length, part) => length + part.length, 0));
  let offset = 0;
  for (const part of parts) {
    all.set(part, offset);
    offset += part.length;
  }
  return all;
}

/** Rejects if [text] is not a public key on the curve. */
export function importWatchKey(text) {
  return crypto.subtle.importKey("raw", fromBase64Url(text), CURVE, true, []);
}

export async function encryptForWatch(watchKey, email, password) {
  const pair = await crypto.subtle.generateKey(CURVE, false, ["deriveBits"]);
  const shared = await crypto.subtle.deriveBits({ name: "ECDH", public: watchKey }, pair.privateKey, 256);

  const encoder = new TextEncoder();
  const watchBytes = new Uint8Array(await crypto.subtle.exportKey("raw", watchKey));
  const pageBytes = new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey));
  const key = await crypto.subtle.deriveKey(
    {
      name: "HKDF",
      hash: "SHA-256",
      salt: new Uint8Array(32),
      info: concat(encoder.encode(LABEL), watchBytes, pageBytes),
    },
    await crypto.subtle.importKey("raw", shared, "HKDF", false, ["deriveKey"]),
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );

  const iv = crypto.getRandomValues(new Uint8Array(12));
  const message = encoder.encode(JSON.stringify({ email, password }));
  const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, message));
  return toBase64Url(concat(pageBytes, iv, sealed));
}
