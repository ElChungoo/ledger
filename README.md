# Ledger

A private tracker for one person. This repository holds only the app's code, never any entries.

- Entries are encrypted on the device (AES-GCM, with a key protected by a passphrase) before they are stored.
- `firestore.rules` lets one Google account in and accepts only encrypted records. `OWNER_EMAIL` is a placeholder: the real address is set in the Firebase console and never committed.
- `config.js` holds Firebase's public settings. They identify the project and do not grant access.
- `vendor/firebase.js` is the official Firebase JavaScript SDK, bundled so the page loads no outside scripts.

Never commit entries, backups, email addresses, passwords or service account keys.
