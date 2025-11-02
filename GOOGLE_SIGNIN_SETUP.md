# Google Sign-In Setup Guide

## Overview

Google Sign-In is an **optional** feature in this Weather Analytics Dashboard. The app works perfectly fine without it! However, if you want to enable user authentication, follow this guide.

## Quick Note

**⚠️ Google Sign-In is OPTIONAL!**
- The app works fully without Google Sign-In
- Weather data, favorites, and settings work without authentication
- Only set this up if you want user profiles

## Step-by-Step Setup

### Step 1: Go to Google Cloud Console

1. Visit [https://console.cloud.google.com/](https://console.cloud.google.com/)
2. Sign in with your Google account

### Step 2: Create a Project

1. Click on the project dropdown at the top
2. Click "New Project"
3. Enter a project name (e.g., "Weather Dashboard")
4. Click "Create"
5. Wait for the project to be created (takes a few seconds)
6. Select your new project from the dropdown

### Step 3: Enable Google+ API

1. In the left sidebar, go to **"APIs & Services"** → **"Library"**
2. Search for "Google+ API"
3. Click on it
4. Click **"Enable"**
5. Wait for it to enable

### Step 4: Configure OAuth Consent Screen

1. Go to **"APIs & Services"** → **"OAuth consent screen"**
2. Select **"External"** (unless you have a Google Workspace)
3. Click **"Create"**
4. Fill in the required fields:
   - **App name:** Weather Dashboard
   - **User support email:** Your email
   - **Developer contact email:** Your email
5. Click **"Save and Continue"**
6. On the "Scopes" page, click **"Save and Continue"** (no changes needed)
7. On the "Test users" page, click **"Save and Continue"**
8. Review and click **"Back to Dashboard"**

### Step 5: Create OAuth 2.0 Client ID

1. Go to **"APIs & Services"** → **"Credentials"**
2. Click **"+ Create Credentials"** at the top
3. Select **"OAuth 2.0 Client ID"**
4. Choose **"Web application"**
5. Enter a name (e.g., "Weather Dashboard Web Client")
6. Under **"Authorized JavaScript origins"**, click **"+ Add URI"**
7. Add: `http://localhost:3000`
8. (Optional) If deploying to production, also add your production URL
9. Click **"Create"**
10. A popup will show your Client ID - **COPY IT!**

### Step 6: Add Client ID to Your Project

1. Open your project folder
2. Create a `.env` file in the root (if it doesn't exist):
   ```bash
   cp .env.example .env
   ```
3. Open `.env` and add your Client ID:
   ```env
   REACT_APP_WEATHER_API_KEY=your_weatherapi_key_here
   REACT_APP_GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
   ```
4. **Save the file**

### Step 7: Restart the Development Server

1. Stop the server (Ctrl+C)
2. Start it again:
   ```bash
   npm start
   ```

### Step 8: Test Google Sign-In

1. Open the app at [http://localhost:3000](http://localhost:3000)
2. Click the "Sign in with Google" button in the top right
3. Select your Google account
4. You should see your profile picture and name!

## Troubleshooting

### "Setup Required" Button Shows

**Problem:** The button shows "Setup Required" instead of "Sign in with Google"

**Solution:**
- Make sure you've added the Client ID to `.env`
- Make sure the variable name is exactly `REACT_APP_GOOGLE_CLIENT_ID`
- Restart the development server after editing `.env`

### "redirect_uri_mismatch" Error

**Problem:** Error says the redirect URI doesn't match

**Solution:**
- Go back to Google Cloud Console → Credentials
- Edit your OAuth 2.0 Client ID
- Make sure `http://localhost:3000` is in "Authorized JavaScript origins"
- Do NOT add a redirect URI (not needed for this implementation)

### "Access blocked: This app's request is invalid"

**Problem:** Google shows this error when trying to sign in

**Solution:**
- Make sure you completed the OAuth consent screen setup
- Check that your Client ID is correct in `.env`
- Try adding your email as a test user in the OAuth consent screen

### Sign-In Popup Doesn't Appear

**Problem:** Nothing happens when clicking the button

**Solution:**
- Check browser console for errors (F12)
- Make sure pop-ups are not blocked
- Try a different browser
- Check that the Google API script loaded (look in Network tab)

### "Invalid Client ID" Error

**Problem:** Error about invalid client ID

**Solution:**
- Double-check your Client ID in `.env`
- Make sure there are no extra spaces
- Make sure you copied the entire Client ID
- The Client ID should end with `.apps.googleusercontent.com`

## Production Deployment

When deploying to production:

1. Go back to Google Cloud Console → Credentials
2. Edit your OAuth 2.0 Client ID
3. Add your production URL to "Authorized JavaScript origins"
   - Example: `https://your-app.com`
4. Update your production `.env` with the same Client ID

## Security Notes

- ✅ Never commit your `.env` file to Git (it's in `.gitignore`)
- ✅ Never share your Client ID publicly (though it's not super sensitive)
- ✅ The Client ID is safe to use in client-side code
- ✅ This implementation doesn't require a Client Secret

## Alternative: Skip Google Sign-In

If you don't want to set up Google Sign-In:

1. Simply don't add `REACT_APP_GOOGLE_CLIENT_ID` to your `.env`
2. The app will show a "Setup Google Sign-In" button
3. All other features work normally
4. User preferences are still saved to localStorage

## Need Help?

Common issues:
- **Forgot to restart server after editing .env** → Restart with `npm start`
- **Wrong variable name in .env** → Must be `REACT_APP_GOOGLE_CLIENT_ID`
- **Client ID has spaces** → Remove any spaces from the Client ID
- **Using wrong URL** → Must use `http://localhost:3000` for development

## Visual Guide

Here's what you should see in Google Cloud Console:

### Credentials Page:
```
OAuth 2.0 Client IDs
Name: Weather Dashboard Web Client
Type: Web application
Client ID: 123456789-abc...apps.googleusercontent.com
```

### Authorized JavaScript origins:
```
http://localhost:3000
```

### Your .env file should look like:
```env
REACT_APP_WEATHER_API_KEY=abc123def456
REACT_APP_GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
```

That's it! You should now have Google Sign-In working in your Weather Dashboard! 🎉


