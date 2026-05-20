# Deploy Expense Tracker (Public URL — Free)

Your code is committed to git. Follow these steps once (~5 minutes).

## Step 1 — Push to GitHub

1. Open https://github.com/new
2. Repository name: `expense-tracker`
3. **Public** → Create repository (do NOT add README)
4. In terminal, run (replace `YOUR_USERNAME`):

```bash
cd "c:\Users\gagan\OneDrive\Desktop\C++ Tutorials\ExpenseTracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/expense-tracker.git
git push -u origin main
```

Sign in to GitHub if the browser or git asks you.

## Step 2 — Deploy on Vercel (public link for everyone)

1. Open https://vercel.com/signup (use **Continue with GitHub**)
2. Go to **Add New → Project**
3. Import `expense-tracker` repository
4. Framework: **Next.js** (auto-detected)
5. Root Directory: leave as `.` (project root)
6. Click **Deploy**

When finished, you get a URL like:

`https://expense-tracker-xxxx.vercel.app`

Share that link — anyone can open it on phone or laptop.

## Optional — Custom domain

Vercel project → **Settings → Domains** → add your domain.

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Build fails on Vercel | Redeploy; cloud build avoids OneDrive cache issues |
| `git push` rejected | Use GitHub login or Personal Access Token |
| Old localhost only | You must deploy; localhost is only on your PC |
