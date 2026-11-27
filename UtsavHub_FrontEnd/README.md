# UtsavHub — Vendor Registration Frontend Component

High-end, animated React frontend component designed for a city event platform connecting event organizers with local event service vendors (decorations, catering, photography, venues, sound, etc. in Bathinda & the Punjab region).

---

## 🎨 Theme System
- **Background**: Deep Obsidian Charcoal (`#070A0F`, `#0C1118`, `#161F2C`)
- **Primary Accent**: Regal Emerald (`#10B981`, `#059669`)
- **Secondary Accent**: Champagne Gold (`#D4AF37`, `#F59E0B`, `#FDE047`)
- **Card Styling**: Frosted glassmorphism with dynamic ambient light blur and luxury borders

---

## 📁 File Structure
```
FrontEnd/
├── src/
│   ├── components/
│   │   ├── VendorRegistration/
│   │   │   ├── VendorRegistration.tsx   # Master luxury interactive component
│   │   │   ├── vendorData.ts            # Categories, mock data for "Fetch", Punjab cities
│   │   │   └── index.ts                 # Clean barrel export
│   │   └── vendor-registration.tsx      # Direct alias matching wireframe filename
│   ├── types/
│   │   └── vendor.ts                    # TypeScript schema matching wireframe fields
│   ├── App.tsx                          # Demo showcase page with luxury header & footer
│   ├── main.tsx                         # React entry point
│   └── index.css                        # Tailwind & glassmorphism theme utilities
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

---

## 📋 Schema Alignment with Wireframe
All 13 fields from the wireframe notes are mapped in state:
| Wireframe Field | State Property | Description |
| :--- | :--- | :--- |
| `emailid` | `formData.emailid` | Vendor email (used with **Fetch** button) |
| `name` | `formData.name` | Contact person / owner name |
| `contact` | `formData.contact` | 10-digit mobile contact number |
| `business` | `formData.business` | Business / Agency name |
| `area` | `formData.area` | Locality (Model Town, Civil Lines, etc.) |
| `address` | `formData.address` | Street address / landmark |
| `city` | `formData.city` | City name (e.g., Bathinda) |
| `estd` | `formData.estd` | Established year (e.g., 2018) |
| `selcate` | `formData.selcate` | Array of selected event categories |
| `website` | `formData.website` | Website URL |
| `insta` | `formData.insta` | Instagram profile / handle |
| `shoppicurl` | `formData.shoppicurl` | Shop / Studio photo preview or URL |
| `certpicurl` | `formData.certpicurl` | Business certificate preview or URL |

---

## ✨ Extra Features Added (For User Review)
As requested by the prompt directives, here is the clear list of all extra features added beyond the bare wireframe:
1. **Interactive Image & Document Dropzone with Live Preview**:
   - Instead of plain empty boxes, vendors can drag & drop or click to upload their `Shop Pic` and `Business Certificate`. Instant thumbnail previews appear with a 1-click remove button.
2. **Interactive Category Selector & Tags**:
   - Includes quick-chips for the popular categories mentioned in the wireframe (`Deco`, `Photo`, `Catering`) plus a dropdown containing local event specialties with emojis. Selected categories render as removable emerald chips.
3. **Pre-built "Fetch Profile" Demo**:
   - The wireframe shows an `Email Id` field with a `Fetch` button. Clicking `Fetch` checks existing records and pre-populates the form with animation so you can test the `Update` workflow immediately.
4. **Profile Completeness Meter**:
   - A gold & emerald progress bar at the top displays the percentage of fields completed in real time.
5. **Local Area & City Auto-suggestions**:
   - Datalists with popular Punjab cities and Bathinda localities (Model Town, Civil Lines, Mall Road, etc.) while allowing any custom text.
6. **Backend JSON Payload Inspector**:
   - A toggleable drawer at the bottom of the form displaying the live JSON object in real time, making backend API integration effortless.
7. **Quick Demo Preloaders**:
   - Buttons to quickly test with pre-filled vendors (`🌸 Royal Decor`, `🍲 Shahi Caterers`) or reset the form.

---

## 🚀 Running the Project
```bash
cd FrontEnd
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.
