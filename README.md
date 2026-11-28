# Mednear — Connecting Medicine Discovery, Local Pharmacies and Business Operations.

## The idea

Finding a medicine is not enough. Patients and caregivers also need to know whether nearby pharmacy stock information is reliable and what they can do next. Mednear connects three perspectives: patients and caregivers searching for medicine, local pharmacies maintaining inventory and responding to requests, and business operations learning from stock and search activity.

## Why I chose this idea

I approached this as an information and workflow problem, not only a search problem. The prototype focuses on making uncertainty visible, connecting patient actions to pharmacy operations, and giving each step a clear next action. That keeps the experience practical without implying that sample information is verified.

## How the experience works

- **Medicine search and details:** Search by brand, generic name, active ingredient, manufacturer, or category. Open a medicine record for sample details such as strength, form, uses, precautions, side effects, interactions, storage, and prescription information. Compare up to two listings.
- **Pharmacy discovery and comparison:** Search by city, locality, or PIN code; set a radius; filter by recently confirmed stock or sample opening hours; and sort by distance, price, or stock. Listings include sample contact and directions actions.
- **Stock confidence:** Patient listings show Confirmed, Stale, or Unknown status, with a freshness guide and last-update age.
- **Inventory management:** Pharmacy users can add, edit, and delete batch entries, search and filter the register, and review low-stock and expiry alerts. Inventory edits update patient-facing availability.
- **Reservations and tracking:** Patients can create a simulated 30-minute request from recently updated demo stock. Pharmacy users can update its status; patients can track it in the same browser. Active holds reduce available stock, and collection deducts it.
- **Business insights:** The workspace shows inventory and reservation summaries, stock and expiry alerts, recent searches, unavailable-search signals, and trends derived from demo activity.

## My key design decision

I made stock freshness part of the availability result. Recently updated demo inventory is **Confirmed**; inventory older than four hours is **Stale**; and missing or expired current listings are **Unknown**. Stale and unknown listings cannot be reserved in the demo.

An available/unavailable label alone can hide whether its information is trustworthy. Showing freshness helps people understand when they can act on a listing and when they should verify it before travelling. “Confirmed” means only a recent local demo inventory update, not confirmation from a real pharmacy.

## Technologies and tools

The project uses React and React DOM, TypeScript, Vite, and CSS. Demo state is saved in browser `localStorage`. The package scripts provide Vite development and preview commands, TypeScript build checks, and ESLint. I also used GitHub Copilot as an AI-assisted development tool.

## How I used AI

I used AI assistance to explore implementation approaches, build and refine components, debug issues, and exercise workflows. I reviewed the resulting implementation and tested the important user and pharmacy flows; I am not presenting AI-assisted work as entirely manual.

## Experiments and testing

I tested the patient journey from medicine search and details through pharmacy discovery, reservation, and tracking. Browser checks covered all three stock-confidence states, the effect of inventory edits on patient listings, reservation transitions (including confirmation, pickup, collection, rejection, cancellation, and expiry), the countdown, and stock changes on holds and collection. I also checked the responsive layout at a 390px viewport. `npm run build` and `npm run lint` passed.

## What worked and what did not

The local demonstration connects patient discovery, pharmacy inventory, simulated reservations, and browser-based business insights. Inventory updates and reservation status changes are reflected in the same browser, and stale or unknown listings do not accept holds.

The data is illustrative: pharmacy names and contact details, medicine catalogue information, prices, hours, distances, and stock are samples. Reservation requests are not sent to pharmacies. Analytics reflect only actions and inventory in this browser; they are not real-world demand or sales data. Medical information is unverified and must not be used for clinical decisions or to change prescribed treatment.

## What I would improve

Next steps would include connecting a verified medicine database and live pharmacy inventory, adding real authentication and secure accounts, sending actual reservation notifications, integrating location and maps, and developing business analytics from reliable operational data.

## How to run locally

From the project directory:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To check the project or preview a production build:

```sh
npm run build
npm run lint
npm run preview
```

## Important demo limitations

This is a product prototype, not a production service. It has no backend, real account security, live inventory feed, real pharmacy confirmation, verified medical-data source, GPS, or live map integration. The illustrative area view is not a map; directions open a map search using a sample address, and contact actions use sample details. Demo data remains in this browser's `localStorage`; clearing site data resets it.
