# DermaSense Web App

DermaSense is a Next.js health-tech web application for responsible AI-assisted skin image review. It combines authenticated user accounts, image upload, a Python/ML prediction backend, MongoDB-backed user data, Cloudinary image storage, and a Gemini-powered explanation chatbot.

> **Medical safety note:** DermaSense is for education and triage support only. It does not diagnose, treat, or replace a licensed clinician. High-risk, changing, painful, bleeding, or suspicious lesions should be reviewed by a doctor.

## Product flow

1. **Create an account or sign in** with the DermaSense auth flow.
2. **Upload a skin image** from the dashboard.
3. **Run model prediction** by forwarding the image to the configured `BACKEND_URL /predict` service.
4. **Review the scan result** in the dashboard.
5. **Open the AI explanation chat** to ask follow-up questions about the prediction, next steps, and when to seek care.
6. **Escalate to a clinician** whenever model confidence, symptom risk, or user concern is high.

## Architecture

```text
Browser / Next.js UI
  ├─ Auth pages and dashboard
  ├─ /api/auth/* routes for register, login, logout, and current user
  ├─ /api/analyze-image route for image validation and backend prediction proxy
  ├─ /api/chatbot route for Gemini explanations
  ├─ MongoDB for user records
  ├─ Cloudinary for image asset storage
  └─ External ML backend exposed through BACKEND_URL
```

## Tech stack

- **Frontend:** Next.js App Router, React, Tailwind CSS, Radix UI components
- **Auth:** JWT cookie sessions with `httpOnly`, `sameSite=lax`, and production-only `secure` cookies
- **Database:** MongoDB
- **AI explanation:** Google Gemini API
- **Image hosting:** Cloudinary
- **Model inference:** Separate backend service called through `BACKEND_URL/predict`

## Required environment variables

Copy `.env.example` to `.env.local` and fill every value needed by the features you run locally.

```bash
cp .env.example .env.local
```

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string for users and app data. |
| `JWT_SECRET` | Strong private signing key for auth tokens. Generate at least 32 random bytes; never use a public default. |
| `GEMINI_API_KEY` | Google Gemini API key used by the chatbot route. |
| `BACKEND_URL` | Base URL of the image-analysis backend, for example `http://localhost:8000`. |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name for uploads. |
| `CLOUDINARY_API_KEY` | Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret. |

Generate a strong local JWT secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

## Local development

Install dependencies:

```bash
npm install
```

Start the Next.js app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Image-analysis backend contract

The dashboard posts a form-data field named `image` to `/api/analyze-image`. The Next.js route validates that the upload is a JPEG, PNG, or WebP image under 5 MB, then forwards it to:

```text
POST {BACKEND_URL}/predict
form-data field: file
```

The backend should return JSON containing at least a prediction value, for example:

```json
{
  "prediction": "Low-risk benign-appearing lesion",
  "confidence": 0.82
}
```

If `BACKEND_URL` is missing, the API returns `503` with a clean configuration error instead of attempting to call `undefined/predict`.

## Trust, safety, and explainability roadmap

DermaSense should be treated as a medical-AI surface, not a generic chatbot. Recommended next improvements:

- Persist scan history with prediction, confidence, timestamp, and user ID.
- Add per-user rate limits and abuse protection for auth, chatbot, and image-analysis routes.
- Store chatbot sessions durably instead of in module memory.
- Require authentication inside AI and image-analysis API routes.
- Add structured AI response schemas that separate: likely explanation, uncertainty, red flags, and recommended next steps.
- Show prominent “consult a doctor” warnings for high-confidence/high-risk predictions and for symptoms such as bleeding, rapid growth, pain, or color/shape changes.
- Add audit-friendly logging without storing sensitive images or medical details unnecessarily.

## Security notes

- `JWT_SECRET` is required at runtime; the app intentionally fails token generation/verification when it is missing.
- Login and registration cookies use `httpOnly`, `sameSite=lax`, `path=/`, and `secure` in production.
- Uploaded images are validated before being forwarded to the inference backend.
- Do not commit `.env.local`; use `.env.example` to document configuration without secrets.

## Scripts

```bash
npm run dev     # start local development server
npm run build   # create production build
npm run start   # run production server after build
npm run lint    # run Next.js lint script, if configured
```
