# Auto Form Filler — Chrome Extension

A Chrome extension that automatically fills job application forms using your saved personal profile. Works across Google Forms, LinkedIn, Naukri, Workday, Greenhouse, Lever, and most generic HTML forms. Currently this is focused on technical roles.

---

## Features

- **One-click autofill** — fills name, email, phone, address, education, experience, and more
- **Smart field detection** — reads `aria-label`, `<label for="">`, `data-automation-id`, placeholder, sibling text, and parent container text to match fields across different platforms
- **Interactive selection** — prompts you to choose which experience entry or achievement to fill when a form has those fields, rather than blindly picking the first one
- **No auto-submit** — always alerts you to review before submitting
- **Import / Export** — back up and restore your profile as a JSON file
- **Duplicate-free coding profiles** — enforces at least one coding profile link with no duplicates

---

## Project Structure

```
form-filler-extension/
├── manifest.json              # Chrome extension manifest (MV3)
├── background.js              # Service worker
├── content.js                 # Injected into pages — field detection + fill logic
│
└── popup/                     # React app (built with Vite)
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── styles.css
        ├── components/
        │   ├── ProfileForm.jsx    # Profile input UI
        │   ├── ImportExport.jsx   # JSON backup and restore
        │   └── Buttons.jsx        # Autofill trigger
        └── utils/
            ├── storage.js         # chrome.storage.local wrapper
            └── validators.js      # Profile validation
```

---

## Installation

### Prerequisites

- Node.js v18 or later
- Google Chrome (or any Chromium-based browser)

### Steps

**1. Clone the repository**

```bash
git clone https://github.com/AakritiMeh/automatic-form-filler-extension
cd automatic-form-filler-extension
```

**2. Build the popup**

```bash
cd popup
npm install
npm run build
```

This generates a `dist/` folder at the project root.

**3. Load into Chrome**

1. Open `chrome://extensions`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked**
4. Select the root `automatic-form-filler-extension/` folder (not the `popup/` subfolder)

**4. Grant site access**

After loading:

1. Click the puzzle piece icon → find **Auto Form Filler** → click the three-dot menu
2. Go to **Manage extension** → **Site access** → select **On all sites**

> This is required for the extension to inject into job portals.

---

## Usage

### 1. Save your profile

Click the extension icon → fill in all your details across the sections:

| Section         | Fields                                                        |
| --------------- | ------------------------------------------------------------- |
| Personal        | Name, Email, Phone, Date of Birth                             |
| Address         | Current address, Permanent address                            |
| Social          | LinkedIn, GitHub, Portfolio, Twitter, Medium                  |
| Coding Profiles | LeetCode, Codeforces, etc. (min. 1 required)                  |
| Education       | 10th, 12th / Diploma, University details with CGPA or %       |
| Experience      | Company, Role, Duration, Description (multiple entries)       |
| Achievements    | Achievements, Certifications (with expiry), Patents (with ID) |

Click **Save Profile** when done.

### 2. Autofill a form

1. Navigate to any job application form
2. Click the **Auto Form Filler** extension icon
3. Click **⚡ Autofill This Form**
4. If the form has experience or achievement fields, a selection dialog will appear — choose which entry to use
5. Review the filled form and submit manually

---

## Supported Sites

| Site                       | Status                   |
| -------------------------- | ------------------------ |
| Google Forms               | ✅                       |
| LinkedIn Easy Apply        | ✅                       |
| Naukri                     | ✅                       |
| Workday                    | ✅                       |
| Greenhouse                 | ✅                       |
| Lever                      | ✅                       |
| Generic HTML forms         | ✅                       |
| `chrome://` internal pages | ❌ (browser restriction) |
| PDF pages                  | ❌ (browser restriction) |

---

## How Field Detection Works

`content.js` uses a layered label-extraction strategy on every input and textarea it finds:

1. `aria-label` attribute
2. `aria-labelledby` resolved to DOM text
3. `<label for="id">` association
4. Closest wrapping `<label>` element
5. Parent container text (up to 5 levels, checked for `role`, class names like `field`, `label`, `form`)
6. Previous sibling element text
7. Platform-specific attributes: `data-automation-id` (Workday), `data-field-name` (Lever/Greenhouse), `data-qa` (Naukri)

The extracted text is lowercased and matched against 40+ keyword patterns to classify the field (e.g. `"date of birth"` → `dob`, `"current address"` → `address_current`).

---

## Development

### Run in dev mode (hot reload for popup UI)

```bash
cd popup
npm run dev
```

Note: the extension itself must still be loaded unpacked in Chrome. Dev mode only hot-reloads the popup React UI.

### Rebuild after changes

```bash
cd popup
npm run build
```

Then go to `chrome://extensions` and click **Reload** on the extension.

### Linting

```bash
cd popup
npm run lint
```

---

## Profile Data Format

Your profile is stored in `chrome.storage.local` under the key `userData`. Here is the full structure:

```json
{
  "version": "1.0",
  "profile": {
    "name": "Aakriti Mehrotra",
    "email": "aakriti@example.com",
    "phone": "+91 9876543210",
    "dob": "2000-05-15",
    "address": {
      "current": {
        "line1": "",
        "line2": "",
        "city": "",
        "state": "",
        "pincode": ""
      },
      "permanent": {
        "line1": "",
        "line2": "",
        "city": "",
        "state": "",
        "pincode": ""
      }
    },
    "social": {
      "linkedin": "https://linkedin.com/in/aakriti",
      "github": "https://github.com/aakriti",
      "portfolio": "https://aakriti.dev",
      "twitter": "",
      "medium": "",
      "others": []
    },
    "codingProfiles": ["https://leetcode.com/u/aakriti"],
    "education": {
      "tenth": {
        "school": "",
        "board": "CBSE",
        "type": "percentage",
        "value": "92",
        "max": 100
      },
      "twelfth": {
        "school": "",
        "board": "CBSE",
        "type": "percentage",
        "value": "88",
        "max": 100,
        "isDiploma": false
      },
      "university": {
        "universityName": "",
        "collegeName": "",
        "course": "B.Tech",
        "stream": "Computer Science",
        "type": "cgpa",
        "value": "8.8",
        "max": "10",
        "passingYear": "2026"
      }
    },
    "experience": [
      {
        "company": "ABC Corp",
        "role": "Software Engineer",
        "from": "2023-07",
        "to": "",
        "isCurrentlyWorking": true,
        "description": "Built and maintained REST APIs."
      }
    ],
    "achievements": [
      {
        "type": "achievement",
        "title": "Smart India Hackathon Finalist",
        "description": ""
      },
      {
        "type": "certification",
        "title": "AWS Cloud Practitioner",
        "validTill": "2026-12-31",
        "isLifetime": false
      },
      {
        "type": "patent",
        "title": "Adaptive Cache Prefetcher",
        "patentId": "IN202311012345",
        "description": ""
      }
    ]
  }
}
```

---

## Import / Export

Use the **Export** button to download your profile as `profile.json`. Use the **Import** button (Choose file) to restore it on another device or browser. The imported file must match the schema above and pass validation (name, email, and at least one coding profile are required).

---

## Known Limitations

- Cannot run on `chrome://` pages, `edge://` pages, or PDFs — this is a hard browser security restriction
- Sites that render fields inside Shadow DOM (some Workday versions) may have partial fill coverage
- Dropdown (`<select>`) and checkbox fields are not autofilled — only text inputs and textareas
- React-controlled inputs on some sites may need a page refresh before autofill registers correctly

---

## Tech Stack

| Layer             | Technology                                      |
| ----------------- | ----------------------------------------------- |
| Extension runtime | Chrome Manifest V3                              |
| Popup UI          | React 18 + Vite                                 |
| Styling           | Inline styles (no external CSS framework)       |
| Storage           | `chrome.storage.local`                          |
| Linting           | ESLint with react-hooks + react-refresh plugins |

---

## License

MIT
