// ==UserScript==
// @name         Hide GMX content and auto login
// @namespace    http://tampermonkey.net/
// @version      0.2
// @description  Hide unwanted content and auto login to GMX email.
// @author       Andre Machado
// @match        *://www.gmx.com/*
// @match        *://www.gmx.net/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Array of class names
    const classNames = ['seobox-bottom', 'content-wrapper', 'footer-wrapper'];

    // Create a selector string from the array
    const selector = classNames.map(className => `.${className}`).join(',');

    // Get elements that match any of the class names
    const elements = document.querySelectorAll(selector);

    // Log the elements to the console and hide them
    elements.forEach(element => {
        // console.log(element);
        element.style.display = 'none';
    });

    // Function to wait for a specified time
    function wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Wait until fn() returns a truthy value, or return null after timeout
    async function waitFor(fn, timeout = 10000, interval = 100) {
        const start = Date.now();
        while (Date.now() - start < timeout) {
            const result = fn();
            if (result) return result;
            await wait(interval);
        }
        return null;
    }

    // Main function to open the login layer and submit once credentials are filled
    async function waitAndLogin() {
        // Wait for the login layer to be rendered
        const loginLayer = await waitFor(() => document.querySelector('.login-layer'));
        if (!loginLayer) {
            console.log('Login layer not found');
            return;
        }

        // GMX removed #login-button; the header trigger is now .button-login
        // (desktop) / .nav-login (mobile). Prevent the placeholder href from
        // navigating if the site's own handler isn't attached yet.
        const loginButton = document.querySelector('.button-login, .nav-login');
        if (loginButton) {
            loginButton.addEventListener('click', event => event.preventDefault(), { once: true });
            loginButton.click();
        } else {
            console.log('Login button not found');
        }

        // The site reveals the form by adding "open" to .login-layer; do it
        // explicitly in case the trigger click didn't reach the site's handler.
        loginLayer.classList.add('open');

        // Focusing the email field helps password managers/browser autofill.
        const emailInput = document.getElementById('login-email');
        if (emailInput) emailInput.focus();

        // Wait for autofill to populate the fields. Submitting empty fields
        // redirects to loginFailedURL (https://www.gmx.com/logout?ls=wd).
        const email = await waitFor(() => {
            const el = document.getElementById('login-email');
            return el && el.value ? el : null;
        });
        const password = await waitFor(() => {
            const el = document.getElementById('login-password');
            return el && el.value ? el : null;
        });

        if (!email || !password) {
            console.log('Login fields not filled; skipping submit to avoid logout redirect');
            return;
        }

        // Click the submit button
        const button = document.querySelector('.btn.btn-block.login-submit');
        if (button) {
            button.click();
        } else {
            console.log('Button not found');
        }
    }

    // Call the main function
    waitAndLogin();
})();
