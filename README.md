# Tribal Call (phone version)

No server needed. The app is plain files on GitHub Pages; Supabase (free) passes the alerts between phones.

## Setup (about 15 minutes, once)

### 1. Supabase
1. Go to **supabase.com**, sign up, and click **New project**. Any name, choose the **Sydney** region, set a database password (you won't need it again).
2. When it's ready, click **SQL Editor** in the left menu, then **New query**.
3. Open `supabase-setup.sql` from this folder in Notepad, copy everything, paste it in, and click **Run**. It should say "Success".
4. Click **Project Settings** (cog icon), then **API** (or **API Keys**). Copy two things:
   - the **Project URL** (looks like `https://abcd1234.supabase.co`)
   - the **anon / publishable key** (a long string). *Not* the service_role / secret key.

### 2. Put your keys in the app
Open `index.html` in Notepad or VS Code. Near the bottom, find these two lines and paste your values between the quotes:
```
const SUPABASE_URL = 'https://YOUR-PROJECT.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR-ANON-KEY';
```
Save. (The anon key is designed to be public; the database only allows the three safe actions in the SQL file.)

### 3. GitHub Pages
1. Create a new repository, e.g. `family-sos`.
2. Click **Add file → Upload files** and drag in everything from this folder (including the .webp and .png images). Commit.
3. Go to **Settings → Pages**, set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**, and Save.
4. After a minute your app is at `https://YOUR-USERNAME.github.io/family-sos/`

### 4. On each phone
1. Open that address (**Safari on iPhone**, **Chrome on Android**).
2. **iPhone:** Share button → **Add to Home Screen**, then open Tribal Call from the Home Screen. **Android:** tap **Install**.
3. First person: tap **Make a new family code**, join, then **Settings → Share code** and send it to everyone else.
4. Everyone else: enter their name and that code, tap **Join and turn on alerts**, and allow notifications and location.

## Good to know
- **Keep it open when it matters.** Alerts arrive instantly while the app is open, and the alert shows up as soon as someone reopens the app. Phones (especially iPhones) pause web apps in the background, so a closed app won't ring. Fixing that needs a push notification sender (a Supabase Edge Function using Web Push); `sw.js` is already set up to receive them.
- **Silent mode:** the siren plays through the phone speaker, but a web app can't override silent/Do Not Disturb.
- **Family code = the key.** Anyone with it can see your family's alerts. Use the generated code and share it privately.
- **Updating the app:** change files on GitHub; phones pick up the new version next time they open it.
- **Stuck on "Reconnecting…"?** Check the URL/key in `index.html`, and in Supabase under **Realtime → Settings** make sure public access to channels is allowed.

Not a replacement for emergency services. In danger, call 000.
