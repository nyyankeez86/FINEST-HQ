# On The Job Privacy Policy

**Effective date: December 27, 2026**

This Privacy Policy describes how On The Job (“the app,” “we”) handles information when you use the On The Job web app and any future official store builds that use the same services. It is based on the current product, including its cloud database rules, and on Map and Directory features that may use location (for example to sort nearby fuel sites or to show your current sector).

On The Job is a scheduling and reference tool for invited New York City Police Department users. It is currently invite-only (beta). A request to use the app is reviewed by an app administrator before an account is approved.

This is a product description, not legal advice. The publisher should have it reviewed before submitting it to the Apple App Store or Google Play.

---

## 1. Contact

On The Job  
Privacy contact email: **FINESTHQapp@gmail.com**

Please do not include tax numbers, shield numbers, reference numbers, or other sensitive pedigree information in email.


---

## 2. Whose information this covers

This policy applies to people who:

- request beta access or sign in,
- use the app on a device, including in local (signed-out) mode, or
- subscribe a calendar app to their On The Job feed, or send a suggestion.

The app is intended for adult, invited department users. It is not directed at children. See [Children](#10-children).

---

## 3. Information we collect and store in the cloud

When cloud sign-in is turned on, the app uses **Supabase** (Postgres, Auth, Storage, and Edge Functions) as the hosted database and account service. Your account and the records described below are stored there.

### Account

When you request access, you choose a username and password and may provide an optional name and your command. The app creates a sign-in identifier in the form of a username plus a configured email domain (this is not a personal email address you type). Supabase Auth stores that identifier and a hashed password. A profile is created with your username, optional name, optional command, approval status, role (user or administrator), and related timestamps.

An administrator can see the account roster (username, the name you provided, approval status, role, and, through the profiles table, command, plus the platform (iOS, Android, or Web), app version/build number, web bundle version, and last-seen time reported by your device (for diagnosis purposes and for error tracking)) in order to approve or deny access. Administrators cannot read your synced schedule, other `user_records`, or the tax and reference numbers described below through the app’s row-level security policies.

### Tax number and reference number

Your tax number and reference number are stored in your account and are visible only to you. Only your signed-in account can read or update those fields (own-row access). Other users and app administrators cannot read them through the app’s row-level security policies. They come back when you sign in on a new device. They are stored separately from your general synced schedule (`user_records`).

### Schedule and other synced records

If your account is approved, the app syncs the following to your own rows in the database (last-write-wins), and they come down to any device where you sign in:

- profile information that is not listed as device-only (for example rank, name used in the app, command, chart, tour, hire date, and assignment history),
- app settings, except the private fields listed in [section 4](#4-information-that-stays-on-the-device-only),
- tours and daily schedule entries,
- overtime,
- leave,
- assignments, including paid-detail *entries you type or save* (vendor, address, times, amounts, and similar fields),
- extra tour / +15 overrides,
- slip metadata,
- personal directory contacts (`dirMine`), and
- calendar-sync preferences.

These rows are tied to your user id. Other users cannot read them. App administrators also cannot read them through the app’s row-level security policies. That is not the same as end-to-end encryption; see [Security](#11-security).

### Court and certification slips (files)

If you add a court or certification slip, the PDF and a thumbnail are stored in a private storage folder for your user id, and slip metadata is synced as above. Only your signed-in account can read or write those files through the app’s storage rules. This is separate from paid-detail *screenshots*, which stay on the device (see section 4).

### Personal directory contacts (`dirMine`)

You may add your own phone numbers to a directory entry, or add a fully custom contact. Those personal contacts are saved only in your account (`dirMine`) and sync only to your own database rows. They are not shared with other users and are not merged into the public department directory. The public directory itself is reference data published in the app (from official sources), not information we collect from you.

### Suggestions

If you send a suggestion, the app stores the section you tagged, your message, your username, the time, and any screenshot you attach. Screenshots are stored in a private folder and may be sent only to an app administrator. Administrators can read suggestions and attached screenshots. Other ordinary users cannot.

### Push subscriptions

If you turn on notifications, the app stores a push subscription for that device or browser (endpoint and keys, plus a user-agent string) on your own row. Approved users may save or delete only their own subscription. Notices about new suggestions are sent to administrator devices. You can turn notifications off, which removes or stops using that subscription. A future official store app may also use Apple Push Notification service (APNs) and Firebase Cloud Messaging (FCM) for the same purpose; those providers would then receive a device push token.

### Optional calendar feed

If you create a calendar subscription, the app issues a long, unguessable token and a private feed URL. Calendar apps do not sign in with your password; anyone who has that URL can read a generated calendar of your tours, paydays, overtime, leave, and assignments until you rotate the token or delete your account. Treat the URL like a secret. The token is stored in a table that ordinary users and administrators cannot query directly.

---

## 4. Information that stays on the device only

The app is written so the following stay **on the device only** and are **not uploaded** to the cloud. They are also stripped by the server if they were ever included in a sync by mistake:

- shield number,
- home address,
- your Google Maps key (and whether a backup included it).

Your tax number and reference number are stored in your account, not on the device only; see [Tax number and reference number](#tax-number-and-reference-number) in section 3.

**Paid-detail screenshots** you upload into the paid-detail form are read on the device to help fill vendor, time, and address fields. The screenshot itself is not uploaded to our servers. The first time you use this reader, the app downloads an on-device text-recognition library and language data from a public CDN (jsDelivr). You can always type the details instead.

A copy of your schedule and these private fields also lives in the browser’s local storage (and slip files in on-device storage) so the app can work on that device. Signing out and choosing to remove data from the device erases the local copy; it does not delete your cloud account. See [Your choices](#9-your-choices-and-how-to-delete-your-account).

**Location** is not stored or synced by the app. See the next section.

---

## 5. Location

The app does not store your location, does not sync it, and does not put it in your account.

It may use location only when you use a feature that needs it, and only after the device permission prompt:

- **Nearest fuel** (Map fuel list). If you choose “Use my location,” the device location is used on the device only to sort fuel sites by straight-line distance. It is not saved. If you instead pick a precinct, the app uses that precinct’s map point. If you type an address, that address is sent to NYC GeoSearch (NYC Department of City Planning) to get a point, and that point is also kept only in memory to sort the list.
- **My sector** (Map). If you tap “My sector,” the device location is used once, in memory only, to identify which official NYPD sector you are in. Those coordinates are not stored, not synced, and not written to your account.
- **Travel time estimates**. If you have added your own Google Maps key, the app may use your current location — or, if location is unavailable, the home address stored only on the device — as a starting point and send it to Google’s Distance Matrix service to estimate arrival time. The app does not store those coordinates.

When you view the map, OpenStreetMap’s tile service receives requests for the map tiles of the area you look at. If you tap Google Maps, Apple Maps, or Waze, you leave the app, and that service receives the destination you chose under its own policy.

You can refuse location permission. Nearest fuel still works with a precinct or a typed address. Travel estimates that need a current position will not run without permission (they may fall back to a home address you stored on the device, if you entered one).

---

## 6. Other services the app talks to

We do not sell your information, we do not show ads, and the app does not include advertising or analytics tracking SDKs (for example Google Analytics, Facebook, or similar).

The app does rely on these service providers and public services to operate. They process information only as needed for the feature you use, under their own policies:

| Service | Role |
|---|---|
| **Supabase** | Account authentication, database, file storage, and server functions (our processor). |
| **GitHub Pages** | Hosts the website. Like most hosts, it may process standard technical data such as IP address and browser type. |
| **NYC GeoSearch** (planninglabs.nyc) | Looks up a typed address or helps resolve a New York City location. |
| **Photon** (photon.komoot.io, OpenStreetMap data) | Helps with address suggestions outside New York City. |
| **Google Maps Platform** | Only if you paste your own Maps key: travel-time estimates and some address suggestions. |
| **OpenStreetMap** | Map tiles when you open the map. |
| **NYC Open Data** | Public map reference data: Police Precincts (y76i-bdw7) and NYPD Sectors (5rqd-h5ci), published by the NYPD. The app downloads sector boundaries only after you turn Sector boundaries on, and it may cache that public file on the device like other map data. |
| **jsDelivr** | Delivers the on-device screenshot-reader and (if you capture a suggestion) the screen-capture library. |
| **Google Calendar, Apple Calendar, or another calendar app** | Only if you subscribe your private feed or download an event. |
| **Google Maps, Apple Maps, or Waze** | Only if you open one of those apps for directions. |
| **The device’s push service**, and later **APNs** or **FCM** if used in a store app | Delivers notifications you enabled. |

Public reference data in the app (department directory entries, official precinct boundaries, official NYPD sector boundaries, and the department fuel list) comes from official or publisher-supplied sources. That data is not collected from your account.

### Verified contact list

If an app administrator has verified your account for the restricted department contact list, the app can load that list from our database after you sign in. The list is not bundled into the app files, is not cached by the service worker, and is not kept as a file on the device. It is fetched when you open it and is shown only to members the administrator has approved. Other signed-in users see a locked “request verified access” screen. The list is official unit contact information (no individual officer names). The related PDF, if provided, is stored in a private bucket and is opened through a short-lived link; it is also not cached by the service worker.

---

## 7. Why we use this information

We use the information above to:

- create and approve accounts,
- provide your schedule, pay, overtime, directory, slips, and related features, including sync across your devices,
- send optional notifications and calendar feeds you turn on,
- receive and review suggestions,
- keep the service secure and in working order, and
- comply with law if required.

We do not use this information for advertising, and we do not sell it.

---

## 8. Retention

Cloud data is kept while your account exists, or until you delete it as described below.

If you only use the app on a device without an approved cloud account, your information stays on that device until you remove it or clear the browser’s data.

We delete your account and cloud data from the live database and storage when account deletion succeeds. If the hosting provider keeps operational backups, a copy may remain until those backups expire. We do not publish a fixed backup window.

---

## 9. Your choices and how to delete your account

In the app you can:

- edit or delete individual schedule entries, personal contacts, and slips,
- turn notifications off,
- rotate your calendar feed token, which invalidates the old URL,
- sign out, and
- remove all On The Job data from the device (this erases the local copy and signs you out; your cloud account and synced copy remain until you delete the account).

**To delete your account and cloud data:** sign in, open **Settings**, and tap **Delete my account and cloud data**. You will be asked to confirm. This is meant to remove your Auth account, profile, tax and reference numbers stored in your account, synced records, slip and suggestion files, push subscriptions, calendar token, and suggestions from the live database. Afterward, the app also clears the copy on that device.

The last remaining approved administrator cannot delete that administrator account through this button (the server refuses the request so the project is not left with no admin).

If you cannot reach the in-app control, use the contact email in [section 1](#1-contact).

---

## 10. Children

On The Job is a work tool for invited adult department users. It is not directed at children, and we do not knowingly collect personal information from children under 13. If you believe a child has created an account or provided personal information, contact us using the address in section 1 and we will delete that information.

---

## 11. Security

We take reasonable steps to protect information, including:

- serving the app and talking to the database over HTTPS,
- requiring an approved sign-in for cloud data,
- row-level security so other users cannot read your `user_records`, slip files, or the tax and reference numbers stored in your account, and so administrators cannot read those records in the app,
- stripping the device-only fields listed in section 4 on the device before sync, and again on the server if they appear,
- storing calendar tokens where administrators cannot list them, and
- keeping the VAPID private key used for web push in the server vault, not in the client.

**We do not use end-to-end encryption.** Information in the cloud is readable by the services that store it. People who operate the On The Job project with privileged access to the Supabase project (for example through the dashboard or a secret server key) could access cloud data. App administrators can read suggestions, suggestion screenshots, and account roster fields, as described above. You should not treat the app as a place to store secrets beyond what it already keeps on the device.

No method of transmission or storage is completely secure.

---

## 12. Changes

We may update this policy. The effective date at the top will change when we do. The current version is the one posted at the publisher’s public URL on the On The Job site.

---

## 13. Apple App Store and Google Play

When a store listing is submitted, this policy should be linked in the store metadata and from an easily reached place in the app.
