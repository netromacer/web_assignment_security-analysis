# Web Assignment Security Analysis

## Introduction
This is a security analysis of a website I built for a university assignment. It looks at vulnerabilities in the site's HTML and JavaScript, their impact on users and a business, and how to fix them, so that you can learn how to patch them too.

## Legal Disclaimer
I own this website, so I am authorised to test it with the tools and methods shown here. Do not replicate them on any website unless you own it or have the owner's permission.

## Why?
I'm learning how front-end and back-end web technologies work from a security perspective, and wanted to apply that to a real project. This site was a first-year assignment. I remember trying my best to meet the requirements and get a decent grade. I knew the code was insecure, but I wondered whether there were more flaws than met the eye.

## Security Issues

### Issue 1: Data stored in localStorage
The site uses `localStorage` to store the username, under the key `username`. This is low risk because it is only a username. It would become serious if user IDs or passwords were stored the same way, because `localStorage` is not encrypted and any script running on the page can read it.

<img width="817" height="319" alt="Code using localStorage to store the username" src="https://github.com/user-attachments/assets/f53d2e0c-91c6-473c-9f5d-46e86907fc54" />

If I had stored a password there, an attacker with access to my computer and browser could read it. An attacker who achieved cross-site scripting (XSS) could read, change or send it elsewhere.

**Mitigation:** Never store passwords in the browser. After a server verifies a login, keep the session identifier in a cookie with the `HttpOnly`, `Secure` and `SameSite` attributes. `HttpOnly` stops JavaScript from reading the cookie. Because browsers send cookies automatically, also protect against cross-site request forgery (CSRF), where a logged-in user is tricked into sending an unintended request. See the [HttpOnly documentation](https://community.owasp.org/HttpOnly).

### Issue 2: Unsanitised input (HTML injection)
The site asks for the user's name, and the only check is on the length of the input. The content itself is never sanitised, so HTML typed into the field is rendered as part of the page.

<img width="1913" height="923" alt="The name input on the website" src="https://github.com/user-attachments/assets/d9c702fc-ec51-4d0f-b23e-c6ed708ce2ec" />

<img width="1037" height="414" alt="Code handling the name input" src="https://github.com/user-attachments/assets/5c033900-e62b-4826-86e5-af462ecaeceb" />

To test this, I entered a harmless link to example.com:

```html
<a href="https://example.com/">Click Me</a>
```

<img width="1903" height="907" alt="Injected link rendered on the page" src="https://github.com/user-attachments/assets/5bc2eecb-e493-4b04-801b-f6f629459693" />

The link renders, which confirms the HTML injection.

**Impact:** Here the value is saved only in the visitor's own `localStorage`, so I could only affect my own browser. If the same pattern handled input shown to other users, such as a value from a URL or a database, an attacker could add misleading content or phishing links, or escalate to XSS.

**Mitigation:** Insert user input with `textContent` rather than `innerHTML`, so it is treated as text. If some HTML must be allowed, pass it through a well-maintained sanitisation library.

### Issue 3: Login page can be bypassed
The assignment required a login before the learning goals page. I did this by making a separate HTML login page, and pointing the learning goals tab to it.

<img width="777" height="169" alt="Link from the learning goals tab to the login page" src="https://github.com/user-attachments/assets/957cdec5-bb7f-4689-82f2-b4e4f4e6ae7a" />

The redirect is not very impressive: it only sends you to the login page. Nothing protects the learning goals page itself, so anyone who knows its path can type it into the address bar and skip the login.

<img width="1980" height="593" alt="Entering the learning goals path in the address bar" src="https://github.com/user-attachments/assets/cc5fdb91-0bb6-4f7c-b5b8-ff7acdcf4306" />

<img width="1915" height="531" alt="Navigating directly to the page" src="https://github.com/user-attachments/assets/7eff5aea-d4a1-4335-820e-26635ee25df6" />

<img width="1915" height="665" alt="Learning goals page loaded without logging in" src="https://github.com/user-attachments/assets/c64ac538-f632-4f20-8fa9-945f1671e0e8" />

**Impact:** Content meant to be restricted is open to anyone. On a real site with user or admin pages, this kind of flaw could expose private data or administrative functions.

**Mitigation:** Check authorisation on the server for every request to a protected page, and deny access by default. Then test it by requesting those pages while logged out and with a non-admin account.

### Issue 4: Hardcoded password
The password check is written in the site's JavaScript, so anyone can read the password using the browser's developer tools. I'm sure others doing a web security analysis would find this as humorous as I did.

<img width="1703" height="764" alt="Password visible in the JavaScript source" src="https://github.com/user-attachments/assets/34fdcfc3-94f3-4d68-9fea-1c4f5f862c58" />

**Impact:** Anyone can log in. There is little to protect on this site, but the same mistake on a banking site's admin account could let an attacker create extra accounts to keep access, and steal data or money.

**Mitigation:** Remove the password from the front-end code and verify logins on the server, storing only salted password hashes (for example with bcrypt or Argon2). Once a login succeeds, issue a session cookie as described in Issue 1.

## Conclusion

