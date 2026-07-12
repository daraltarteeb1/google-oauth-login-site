# Google OAuth Login Site

A clean, modern website with Google OAuth 2.0 authentication, built with vanilla HTML/CSS/JS and ready to deploy on Cloudflare Pages.

## 🚀 Features

- ✅ **Google Sign-In** — One-click login with Google Identity Services
- ✅ **Guest Mode** — Browse without signing in
- ✅ **Responsive Design** — Works on mobile, tablet, and desktop
- ✅ **No Build Step** — Pure HTML/CSS/JS, zero dependencies
- ✅ **Cloudflare Pages Ready** — Deploys instantly from GitHub

## 🛠 Setup Instructions

### 1. Get a Google OAuth Client ID

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or use existing)
3. Navigate to **APIs & Services → Credentials**
4. Click **Create Credentials → OAuth client ID**
5. Choose **Web application**
6. Add your deployed domain to **Authorized JavaScript origins**:
   - `http://localhost:8080` (for local testing)
   - `https://your-site.pages.dev` (your Cloudflare Pages URL)
7. Copy the **Client ID**

### 2. Configure the Client ID

Open `index.html` and replace:
```html
data-client_id="YOUR_GOOGLE_CLIENT_ID"
```
with your actual Client ID.

Also update `auth.js`:
```javascript
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID';
```

### 3. Local Testing

Serve the files with any static server:
```bash
npx serve .
# or
python -m http.server 8080
```

Then open `http://localhost:8080`.

### 4. Deploy to Cloudflare Pages

1. Push this repo to GitHub
2. In Cloudflare Dashboard, go to **Pages**
3. Click **Create a project → Connect to Git**
4. Select this repository
5. Use these settings:
   - **Framework preset:** None
   - **Build command:** (leave empty)
   - **Build output directory:** `/`
6. Click **Save and Deploy**

### 5. Update Google OAuth Origins

After your Cloudflare Pages site is live, go back to Google Cloud Console and add your production URL (e.g., `https://google-oauth-login-site.pages.dev`) to the **Authorized JavaScript origins**.

## 📁 File Structure

```
.
├── index.html      # Login page with Google Sign-In button
├── dashboard.html  # Protected dashboard page
├── auth.js         # Authentication logic (JWT parsing, login/logout)
├── styles.css      # Styling
└── README.md       # This file
```

## 🔒 Security Notes

- The Google ID token is validated client-side via JWT parsing. For production apps, always verify the token on your backend.
- User data is stored in `localStorage` for demo purposes. Consider more secure storage for sensitive apps.
- This is a frontend-only demo. Add a backend for session management in production.

## 📄 License

MIT — free to use and modify.
