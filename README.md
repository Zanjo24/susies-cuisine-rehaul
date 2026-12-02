# Susie's Cuisine — Frontend Website Rehaul (SPA)

A frontend web application rehaul for **Susie's Cuisine**, a well-known Kapampangan *kakanin* and heritage food establishment in Pampanga, Philippines. Built as a Single-Page Application (SPA) using React, React Router, and Bootswatch / Bootstrap utility classes with custom reusable components and dummy data.

---

## 1. Background of the Business & Reasons for Rehaul

### Business Background
Founded in **1978** in Pampanga, Philippines, **Susie's Cuisine** started from humble beginnings crafting traditional Kapampangan *kakanin* and sweet delicacies before growing into a recognized local favorite for *merienda* staples, *pasalubong*, and celebration trays across Pampanga.

### Why the Current Website Needs Improvement
* **Outdated Visual Hierarchy & Branding:** A modern layout with a cohesive **Heritage Green** (`#1f5c3a`) and **Warm Gold** (`#e9c46a`) palette and custom brand header creates a clearer, more consistent visual identity across sections.
* **Mobile Responsiveness & Scannability:** Menu items, branch details, and navigation need clean responsive breakpoints and structured filtering/search so visitors on mobile devices can browse effortlessly.
* **Client-Side Navigation (SPA Experience):** Full page reloads during navigation slow down browsing; client-side routing keeps transitions instant across pages.
* **Accurate Dish Imagery & Structured Data:** Separating menu items, business info, and team/dummy data into clean modules ensures every item displays accurate food photography and consistent naming conventions.

---

## 2. Routes & Pages Overview

This application runs as a Single-Page Application (SPA) with client-side routing (no full page reloads when switching routes):

| Route | Page / Screen | Purpose & Content |
| :--- | :--- | :--- |
| `/` | **Home** | Introduces Susie's Cuisine, heritage story, featured dishes, core highlights/team/brand overview, and quick navigation into the full menu and branches. |
| `/menu` | **Menu** | Displays the catalog of *kakanin*, sweets, savory dishes, and party trays/bilao sets with category filtering and search functionality. |
| `/about` | **About** | Shares the brand's history since 1978, mission, core values, milestones, and branch locations across Pampanga. |
| `/team` | **Team** | Presents the team/project showcase using structured dummy data and reusable UI components. |
| `/contact` | **Contact** | Provides branch details, contact information, and an interactive inquiry/contact form layout. |

---

## 3. Tech Stack & Project Structure

* **Framework & Tooling:** React (JavaScript/JSX, no TypeScript), Vite
* **Routing:** `react-router-dom`
* **Styling:** Bootswatch + Bootstrap CSS classes (custom components without prebuilt component libraries)

```text
susies-cuisine-rehaul/
├── public/
│   ├── images/
│   │   └── menu/          # Local menu dish images
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/        # Reusable UI components (e.g., Navbar, Footer)
│   ├── data/              # Dummy data modules (businessData.js, menuData.js, teamData.js)
│   ├── pages/             # Route views (Home.jsx, Menu.jsx, About.jsx, Team.jsx, Contact.jsx)
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

---

## 4. How to Clone, Install & Run (Windows & macOS)

### Prerequisites
Make sure you have **Git** and **Node.js** (LTS version, which includes `npm`) installed on your machine.

### Step 1: Clone the Repository
Open **PowerShell** (Windows) or **Terminal** (macOS) and run:

```bash
git clone <YOUR_REPOSITORY_URL>
cd susies-cuisine-rehaul
```

### Step 2: Install Dependencies
Run the same command on both Windows and macOS:

```bash
npm install
```

### Step 3: Run the Development Server
Start the local Vite dev server on both Windows and macOS:

```bash
npm run dev
```

Open the local URL shown in the terminal (typically `http://localhost:5173/`) in your browser.

### Step 4: Build & Preview Production Bundle (Optional Verification)
Verify there are no build errors or warnings on Windows or macOS:

```bash
npm run build
npm run preview
```

---

## 5. Client Website Reference

* **Current Client Website URL:** `https://susiescuisine.wixsite.com/susiescuisine` *(Replace or verify with the exact active URL included in your submission PDF.)*