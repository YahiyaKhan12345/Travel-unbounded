# Travel Unbounded

A production-style travel company website built with Next.js, featuring destination showcases, company information, and a fully functional booking enquiry system with database persistence.

🔗 **Live Demo:** [Your Vercel URL here]  
📂 **GitHub:** [Your GitHub URL here]

---

## Overview

Travel Unbounded is a full-stack web application for an experiential travel company. The site showcases India and international destinations, tells the company story, and captures travel enquiries through a validated booking form that persists data to MongoDB.

---

## Tech Stack

| Layer       | Technology                     |
|-------------|-------------------------------|
| Framework   | Next.js 14 (App Router)       |
| Frontend    | React 18                      |
| Styling     | Tailwind CSS 3                |
| Backend     | Next.js API Routes            |
| Database    | MongoDB Atlas (Free Tier)     |
| ODM         | Mongoose 8                    |
| Deployment  | Vercel                        |
| Language    | JavaScript (ES6+)            |

---

## Features

- ✅ Responsive travel website (mobile, tablet, desktop)
- ✅ India & International destination sections with reusable card components
- ✅ About page with company story, office locations, and values
- ✅ Travel enquiry booking form with full validation
- ✅ Client-side form validation (required fields, email format, future date, etc.)
- ✅ Server-side API validation (never trust client input)
- ✅ MongoDB persistence with timestamps
- ✅ Loading state during form submission
- ✅ Success/Error UI feedback (no alert() usage)
- ✅ RESTful API design with proper HTTP status codes
- ✅ Basic SEO (page titles, meta descriptions)
- ✅ Secure environment variable handling
- ✅ Bonus: GET /api/enquiry endpoint to view all submissions

---

## Project Structure

```
travel-unbounded/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.js           # Root layout (Navbar + Footer)
│   │   ├── page.js             # Home page
│   │   ├── globals.css         # Global styles + Tailwind
│   │   ├── about/
│   │   │   └── page.js         # About page
│   │   ├── contact/
│   │   │   └── page.js         # Contact/Enquiry page
│   │   └── api/
│   │       └── enquiry/
│   │           └── route.js    # POST & GET /api/enquiry
│   ├── components/             # Reusable UI components
│   │   ├── Navbar.js
│   │   ├── Footer.js
│   │   ├── Hero.js
│   │   ├── DestinationCard.js
│   │   ├── DestinationSection.js
│   │   └── BookingForm.js
│   ├── data/                   # Static data (no DB needed)
│   │   ├── destinations.js
│   │   └── countryCodes.js
│   ├── lib/                    # Utility/config
│   │   └── mongodb.js          # MongoDB connection (cached)
│   └── models/                 # Mongoose schemas
│       └── Enquiry.js
├── .env.example                # Template for env variables
├── .env.local                  # Actual secrets (git-ignored)
├── .gitignore
├── jsconfig.json               # Path aliases (@/)
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

### Architecture

```
User → Next.js Frontend (React + Tailwind)
         ↓
    Booking Form (Client Validation)
         ↓
    POST /api/enquiry (Next.js API Route)
         ↓
    Server-side Validation
         ↓
    MongoDB Atlas (Persistence)
         ↓
    JSON Response (201 / 400 / 500)
         ↓
    Success/Error UI
```

---

## Local Setup

### Prerequisites

- Node.js 18+ installed
- npm or yarn
- MongoDB Atlas account (free tier) — [Sign up here](https://cloud.mongodb.com)

### Steps

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd travel-unbounded

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your MongoDB connection string

# 4. Run the development server
npm run dev

# 5. Open in browser
# http://localhost:3000
```

---

## Environment Variables

| Variable      | Description                          | Required |
|---------------|--------------------------------------|----------|
| `MONGODB_URI` | MongoDB Atlas connection string      | Yes      |

### How to get MONGODB_URI:

1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a free cluster (M0 Sandbox)
3. Create a database user (username + password)
4. Go to **Connect** → **Drivers** → **Node.js**
5. Copy the connection string
6. Replace `<password>` with your actual password
7. Paste into `.env.local`

---

## API Documentation

### POST /api/enquiry

Creates a new travel enquiry.

**Request Body:**
```json
{
  "fullName": "John Doe",
  "countryCode": "+91",
  "contactNumber": "9876543210",
  "email": "john@example.com",
  "dateOfTravel": "2026-12-15",
  "numberOfPeople": 2,
  "hotelCategory": "Deluxe",
  "numberOfChildren": 1
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Enquiry submitted successfully",
  "data": { "id": "..." }
}
```

**Validation Error (400):**
```json
{
  "success": false,
  "message": "Invalid enquiry data",
  "errors": {
    "email": "Enter a valid email address",
    "dateOfTravel": "Travel date must be in the future"
  }
}
```

**Server Error (500):**
```json
{
  "success": false,
  "message": "Something went wrong. Please try again later."
}
```

### GET /api/enquiry (Bonus)

Returns all stored enquiries sorted by most recent.

---

## Deployment (Vercel)

### Steps:

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Add environment variable:
   - Key: `MONGODB_URI`
   - Value: your MongoDB Atlas connection string
5. Click **Deploy**
6. Test the live form submission
7. Verify data appears in MongoDB Atlas

### Important:
- Ensure your MongoDB Atlas cluster allows connections from `0.0.0.0/0` (or Vercel's IP ranges)
- The deployed form must actually save data to the database

---

## Validation Rules

| Field             | Client-side | Server-side | Rule                                    |
|-------------------|:-----------:|:-----------:|----------------------------------------|
| Full Name         | ✅          | ✅          | Required, non-empty                    |
| Contact Number    | ✅          | ✅          | Required, 7-15 digits                  |
| Email             | ✅          | ✅          | Required, valid email format           |
| Date of Travel    | ✅          | ✅          | Required, must be future date          |
| Number of People  | ✅          | ✅          | Required, minimum 1                    |
| Hotel Category    | ✅          | ✅          | Required, one of: Standard/Deluxe/Luxury |
| Number of Children| ✅          | ✅          | Optional, minimum 0                    |

---

## Git Commit Strategy

This project follows meaningful commit history:

```
git commit -m "Initialize Next.js project with Tailwind CSS"
git commit -m "Add static destination data"
git commit -m "Create reusable Navbar and Footer components"
git commit -m "Build responsive Home page with Hero and destinations"
git commit -m "Build About page with company info and offices"
git commit -m "Create booking form with client-side validation"
git commit -m "Set up MongoDB connection with caching"
git commit -m "Add POST /api/enquiry with server-side validation"
git commit -m "Connect form to API with loading/success/error states"
git commit -m "Add SEO metadata to all pages"
git commit -m "Final responsive design polish"
git commit -m "Add README and deployment config"
```

---

## Assumptions & Decisions

1. **App Router chosen** over Pages Router — it's the modern Next.js standard
2. **Destination data is static** (stored in `data/destinations.js`) — no database needed for destinations as per assignment
3. **MongoDB Atlas** chosen for database — free tier, pairs naturally with Next.js
4. **Tailwind CSS** for styling — rapid development, built-in responsive utilities
5. **No authentication** — not required in Phase 1
6. **No separate backend** — Next.js API routes handle all backend logic (simpler deployment, no CORS issues)
7. **Images from Unsplash** — free, high-quality, reliable CDN
8. **Country code dropdown** implemented natively (no external library) for simplicity
9. **Bonus GET endpoint** included to view all enquiries

---

## Testing the Flow

1. Open the deployed URL
2. Navigate to "Plan Your Trip" / Contact page
3. Fill in the booking form with valid data
4. Submit → should see loading spinner → then success message
5. Check MongoDB Atlas → the enquiry document should be there with `createdAt`
6. Try submitting with invalid data → should see validation errors
7. Test on mobile viewport → should be fully responsive

---

## Screenshots

> Add screenshots of Home, About, Contact pages, and the success state here.

---

## License

This project was built as an assignment for Travel Unbounded.
