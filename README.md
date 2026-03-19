# ⭐ yuki.dev — cutesy portfolio

A personal portfolio site built with Next.js, TypeScript, Tailwind CSS, and Firebase.  
Themed around cats 🐱, stars ⭐, and ice cream 🍦 in a warm orange + sky blue + navy palette.

---

## 🗂️ Pages

| Route | Description |
|-------|-------------|
| `/` | Home — about me, hobbies, likes/dislikes, sitcoms, tech |
| `/garden` | Garden — plant timeline of personal milestones |
| `/work` | Work — shipped projects, ongoing, and lessons learned |
| `/connect` | Connect — contact form (sends to Firebase), socials |

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + custom CSS variables
- **Animations:** CSS keyframes (no external lib needed)
- **Backend/DB:** Firebase Firestore (for contact messages)
- **Storage:** Firebase Storage (for future project images)
- **Fonts:** Fredoka (display) · Nunito (body) · Space Mono (mono) via Google Fonts

---

## 🚀 Getting Started

### 1. Clone & install

```bash
git clone <your-repo-url>
cd portfolio
npm install
```

### 2. Set up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Add a **Web App** to the project
4. Enable **Firestore Database** (start in test mode for dev)
5. Copy your config credentials

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in your Firebase config in `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔥 Firebase Firestore

Contact form messages are stored in a `messages` collection with this shape:

```json
{
  "name": "string",
  "email": "string",
  "message": "string",
  "createdAt": "timestamp"
}
```

To receive messages as emails, connect **Firebase Extensions → Trigger Email** or use a service like [Resend](https://resend.com) by adding a Cloud Function.

### Firestore security rules (recommended for production)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /messages/{doc} {
      allow create: if request.resource.data.name is string
                    && request.resource.data.email is string
                    && request.resource.data.message is string;
      allow read, update, delete: if false;
    }
  }
}
```

---

## 🎨 Customisation

### Colours (in `tailwind.config.ts` + `globals.css`)
| Variable | Value | Usage |
|----------|-------|-------|
| `cream` | `#FAF6EF` | Page background |
| `peach` | `#F4A96A` | Accent / stickers |
| `sky` | `#89C4E1` | Accent / highlights |
| `navy` | `#1B3A5C` | Text / borders |
| `off-white` | `#FFFDF8` | Card backgrounds |

### Your data
- **About you:** Edit `src/app/page.tsx` — update the `likes`, `dislikes`, `sitcoms`, `techLikes`, `hobbies` arrays and the hero text.
- **Garden milestones:** Edit `src/lib/data.ts` → `gardenMilestones`
- **Projects:** Edit `src/lib/data.ts` → `projects`
- **Socials & email:** Edit `src/app/connect/page.tsx` → `socialLinks` and the email `href`
- **Site name/title:** Edit `src/app/layout.tsx` and `src/components/layout/Navbar.tsx`

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (navbar + footer)
│   ├── page.tsx            # Home page
│   ├── not-found.tsx       # 404 page
│   ├── garden/
│   │   └── page.tsx        # Garden timeline page
│   ├── work/
│   │   └── page.tsx        # Work/projects page
│   └── connect/
│       └── page.tsx        # Contact page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── ui/
│       ├── Icons.tsx        # All SVG illustrations
│       ├── MarqueeTicker.tsx
│       └── StickerCard.tsx
├── lib/
│   ├── firebase.ts          # Firebase init
│   ├── contact.ts           # Firestore message sender
│   └── data.ts              # Static content data
├── styles/
│   └── globals.css
└── types/
    └── index.ts
```
