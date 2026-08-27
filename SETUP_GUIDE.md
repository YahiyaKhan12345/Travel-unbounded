# 🚀 Setup & Run Guide — Travel Unbounded

Follow these steps to get the project running locally on your machine.

---

## Prerequisites

Make sure you have these installed:

| Tool | Version | Check Command |
|------|---------|---------------|
| Node.js | 18+ | `node --version` |
| npm / pnpm | any | `npm --version` or `pnpm --version` |
| Git | any | `git --version` |

---

## Step 1: Install Dependencies

```bash
cd travel-unbounded
pnpm install
# OR
npm install
```

---

## Step 2: Set Up MongoDB Atlas (Free)

1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com)
2. Sign up / Log in
3. **Create a Free Cluster:**
   - Click "Build a Database"
   - Choose **M0 FREE** tier
   - Select a region close to you
   - Click "Create Cluster"

4. **Create a Database User:**
   - Go to **Database Access** (left sidebar)
   - Click "Add New Database User"
   - Choose **Password** authentication
   - Set a username and password (remember these!)
   - Click "Add User"

5. **Allow Network Access:**
   - Go to **Network Access** (left sidebar)
   - Click "Add IP Address"
   - Click **"Allow Access from Anywhere"** (adds `0.0.0.0/0`)
   - Click "Confirm"

6. **Get Connection String:**
   - Go to **Database** (left sidebar)
   - Click **"Connect"** on your cluster
   - Choose **"Drivers"**
   - Select **Node.js**
   - Copy the connection string (looks like):
     ```
     mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - Replace `<username>` and `<password>` with your actual credentials
   - Add a database name before the `?`:
     ```
     mongodb+srv://myuser:mypass@cluster0.xxxxx.mongodb.net/travel-unbounded?retryWrites=true&w=majority
     ```

---

## Step 3: Create Environment File

```bash
cp .env.example .env.local
```

Open `.env.local` and paste your MongoDB connection string:

```env
MONGODB_URI=mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/travel-unbounded?retryWrites=true&w=majority
```

> ⚠️ **Never commit `.env.local` to Git.** It's already in `.gitignore`.

---

## Step 4: Run the Development Server

```bash
pnpm dev
# OR
npm run dev
```

You should see:

```
▲ Next.js 14.x
- Local:    http://localhost:3000
- Ready in Xs
```

---

## Step 5: Open in Browser

Go to: **[http://localhost:3000](http://localhost:3000)**

You should see:
- ✅ Home page with Hero + Destination cards
- ✅ About page at `/about`
- ✅ Contact/Enquiry form at `/contact`

---

## Step 6: Test the Full Flow

1. Navigate to **http://localhost:3000/contact**
2. Fill in the booking form:
   - Name: `Test User`
   - Phone: `9876543210`
   - Email: `test@example.com`
   - Date: any future date
   - People: `2`
   - Hotel: `Deluxe`
   - Children: `0`
3. Click **Submit Enquiry**
4. You should see:
   - ⏳ Loading spinner while submitting
   - ✅ Green success message: "Enquiry Submitted Successfully!"
5. Verify in MongoDB Atlas:
   - Go to your cluster → **Browse Collections**
   - You should see a `travel-unbounded` database with an `enquiries` collection
   - Your test submission should be there with a `createdAt` timestamp

---

## Step 7: Test Validation

Try submitting with:
- ❌ Empty name → should show "Full name is required"
- ❌ Invalid email (e.g., `abc`) → should show "Enter a valid email address"
- ❌ Past date → should show "Travel date must be in the future"
- ❌ 0 people → should show "At least 1 person is required"

---

## Step 8: Test the API Directly (Optional)

```bash
# Valid request
curl -X POST http://localhost:3000/api/enquiry \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "API Test",
    "countryCode": "+91",
    "contactNumber": "9876543210",
    "email": "api@test.com",
    "dateOfTravel": "2027-01-15",
    "numberOfPeople": 3,
    "hotelCategory": "Luxury",
    "numberOfChildren": 1
  }'

# Expected: 201 Created + success JSON

# Invalid request (missing email)
curl -X POST http://localhost:3000/api/enquiry \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Bad Request",
    "contactNumber": "123",
    "dateOfTravel": "2020-01-01",
    "numberOfPeople": 0,
    "hotelCategory": "Invalid"
  }'

# Expected: 400 Bad Request + validation errors

# Get all enquiries (bonus endpoint)
curl http://localhost:3000/api/enquiry

# Expected: 200 OK + array of all submissions
```

---

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Travel Unbounded full-stack app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/travel-unbounded.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [https://vercel.com](https://vercel.com) → Sign in with GitHub
2. Click **"Add New Project"**
3. Import your `travel-unbounded` repository
4. **Add Environment Variable:**
   - Key: `MONGODB_URI`
   - Value: your MongoDB Atlas connection string
5. Click **Deploy**
6. Wait for build to complete (~1-2 minutes)
7. Your site is live! 🎉

### 3. Verify Production

- Open your Vercel URL
- Submit the enquiry form
- Check MongoDB Atlas to confirm data was saved

---

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| `MONGODB_URI` error on startup | Make sure `.env.local` exists and has the correct connection string |
| Images not loading | Already fixed — using Pexels URLs with `<img>` tags |
| Port 3000 already in use | Kill the other process: `lsof -ti:3000 \| xargs kill` or use `pnpm dev -p 3001` |
| MongoDB connection timeout | Check Network Access in Atlas — allow `0.0.0.0/0` |
| `Module not found` errors | Run `pnpm install` again |
| Build fails on Vercel | Ensure `MONGODB_URI` env var is set in Vercel project settings |

---

## Project Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server (http://localhost:3000) |
| `pnpm build` | Create production build |
| `pnpm start` | Run production build locally |
| `pnpm lint` | Run ESLint |

---

## File Structure Quick Reference

```
src/
├── app/
│   ├── page.js              ← Home page
│   ├── about/page.js        ← About page
│   ├── contact/page.js      ← Contact/Enquiry page
│   └── api/enquiry/route.js ← Backend API (POST + GET)
├── components/              ← Reusable UI components
├── data/                    ← Static destination data
├── lib/mongodb.js           ← Database connection
└── models/Enquiry.js        ← Mongoose schema
```

---

## ✅ You're All Set!

The project is ready to develop, test, and deploy. Good luck! 🌍✈️
