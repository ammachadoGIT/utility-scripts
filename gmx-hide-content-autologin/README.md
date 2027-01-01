# GMX Hide Content & Auto Login

A userscript for GMX webmail that:

- Hides the `.seobox-bottom`, `.content-wrapper`, and `.footer-wrapper` blocks.
- Opens the login dialog and submits it automatically once browser autofill / password manager fills the email and password fields.

## Installation

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. Add `gmx-hide-content-autologin.js` as a new script (or open the raw file to install it).
3. Save and enable the script, then visit `https://www.gmx.com/` or `https://www.gmx.net/`.

The script relies on the browser or password manager to fill `#login-email` and `#login-password`; it will not submit empty fields.
