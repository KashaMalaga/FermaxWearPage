# Privacy Policy for FermaxWear

**Last updated: December 25, 2026**

FermaxWear ("we", "us", or "our") respects your privacy and is committed to protecting it. This Privacy Policy explains how our wearable applications (the "App") handle information.

## 1. Introduction
FermaxWear is an independent application designed for Wear OS and Apple Watch devices to provide convenient access to Fermax door entry systems. This App is not affiliated with, authorized, maintained, sponsored, or endorsed by Fermax.

## 2. Information We Do Not Collect
We do not collect, store, or transmit any of your personal data to our own servers. 
- We do not have a backend server.
- We do not track your usage.
- We do not use cookies or any tracking technologies.

## 3. Information Handled Locally
The App requires certain information to function, which is handled exclusively on your device:
- **Authentication Tokens:** To communicate with the Fermax Cloud API, the App stores authentication tokens (access and refresh tokens).
- **Device Configuration:** The App stores identifiers for your Fermax devices and door keys to allow for quick actions, along with your default door, your settings and the time you last opened a door.

**Security:** On Wear OS, the tokens and settings are encrypted with AES-256-GCM under a key held in the Android Keystore, which never leaves the watch; this data is excluded from Android backup and device transfer. On Apple Watch, the tokens are stored in the Keychain and the settings in the app's own storage, shared only with the app's watch-face widget.

## 4. Third-Party Services
The App communicates directly with **Fermax Cloud Services**. By using this App, you are also subject to Fermax's own Privacy Policy. Your login credentials (email and password) are used only once to authenticate with Fermax Cloud and are never stored by this App; they are exchanged for the tokens mentioned in Section 3.

**Signing in on Wear OS:** you enter your credentials on a web page of ours that the App opens in your phone's browser. The page encrypts them in the browser with a one-time key so that only your watch can read them, and stores nothing. They reach the watch, still encrypted, through a Google web address (`wear.googleapis.com`) and Google's Wear OS software on your phone. The page is hosted on **GitHub Pages**; GitHub never receives your credentials but, like any web host, it can see your IP address when the page loads.

## 5. Permissions
The App may request the following permissions:
- **Internet Access:** Required to communicate with Fermax Cloud to open doors and fetch device status.

The App requests no other permissions and sends no notifications.

## 6. Data Retention
Since we do not collect your data, we do not retain it. Data stored on your watch is kept until you remove it:
- **Logging out** deletes the authentication tokens. The App keeps your default door, your settings and the time you last opened a door, so they are still there when you sign in again.
- **On Wear OS,** clearing the App's data in system settings or uninstalling the App deletes everything it stored.
- **On Apple Watch,** uninstalling the App deletes its settings. The system may keep the authentication tokens in the Keychain after that, so log out before you uninstall the App.

## 7. Changes to This Policy
We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.

## 8. Contact Us
If you have any questions about this Privacy Policy, you can contact us at:
**kshmlg@proton.me**

Or via the GitHub repository where this project is hosted.

---
*This privacy policy is designed to be compliant with standard App Store and Google Play Store requirements for independent clients.*
