# Nattile Auto — നാട്ടിലെ ഓട്ടോ

A responsive bilingual (English + Malayalam) frontend prototype for an online auto-rickshaw booking service aimed at rural Kerala.

## Run locally
1. Extract the ZIP file.
2. Open `index.html` in a browser.

No build tools or package installation are required.

## Deploy on OpenShift
This is a static frontend. You can deploy the folder using an Nginx or Apache HTTP server image, or import the files into a static-site hosting workflow. The web root should contain `index.html`, `style.css`, and `script.js`.

## Included
- English / Malayalam language toggle
- Passenger booking form with pickup, destination, ride timing and passenger count
- Responsive layout for mobile and desktop
- Driver registration contact link (demo email address)
- Demo booking confirmation toast

## Important limitations
This is a frontend-only demonstration. It does not connect to real auto drivers, save bookings, calculate live fares, track vehicles, process payments, or provide authentication. The booking form displays a local demo confirmation only. A production service would need a backend, database, driver onboarding and verification, maps/geocoding, notifications, privacy/security controls, and operational support.

Replace `hello@nattileauto.example` in `index.html` with a real contact address before publishing.
