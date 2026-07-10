**secure-password-generator**
A cryptographic password generation utility ensuring high entropy, length requirements, and entropy validation for maximum security.

### 01 — INSTALL

Bash
> git clone https://github.com/ciellamher/secure-password-generator.git
> cd secure-password-generator
> npm install

---

### 02 — USE

> node generate.js --length 24 --symbols --numbers

Generate a cryptographically secure string instantly.

---

### 03 — WHAT'S INSIDE

- `generate.js` — The core cryptographic randomization logic.
- `cli.js` — The command-line interface arguments parser.
- `entropy.js` — Validation functions to ensure password strength against cracking.

---

### 04 — LICENSE

MIT
