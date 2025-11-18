# Ease My Growth — Publish & go live (repo: `mfcascap-hue/easemygrowth-git`)

This repository contains a static website (HTML/CSS/JS). Below are exact, copy/paste steps to push your site to GitHub and publish it using either Netlify (recommended) or GitHub Pages, and how to point your domain `easemygrowth.in` to the site.

Repository URL (create this repo on GitHub first):

https://github.com/mfcascap-hue/easemygrowth-git

---

## 0) Local push — set the remote and push your code
Open PowerShell and run these commands from your project folder:

```powershell
cd "g:\My Drive\Web Content\ease my growth new website"
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/mfcascap-hue/easemygrowth-git.git
git push -u origin main
```

If the remote already exists, you can update it with:

```powershell
git remote set-url origin https://github.com/mfcascap-hue/easemygrowth-git.git
git push -u origin main
```

---

## Option A — Netlify (recommended)
Why: automatic HTTPS, CDN, easy custom domains, and simple Git integration.

1. Push your code (see step 0 above).
2. Sign up / log in at https://app.netlify.com using your GitHub account.
3. Click "New site" → "Import from Git" → choose GitHub → select `mfcascap-hue/easemygrowth-git`.
  - For a static site with no build step, set the build command blank and publish directory `/`.
4. After deploy you'll get a `*.netlify.app` URL. To use your domain, go to Site settings → Domain management → Add custom domain → enter `easemygrowth.in`.
5. Netlify will show DNS records to add at your domain registrar. Typical example records Netlify uses (Netlify will show the exact ones to use):

  - A 75.2.60.5 -> @
  - A 99.83.190.102 -> @
  - CNAME `www` -> `<your-site>.netlify.app`

6. Add those records in your registrar's DNS panel for `easemygrowth.in` and remove conflicting records. Wait for DNS propagation (minutes to a few hours).
7. Netlify will validate and provision HTTPS automatically; enable "Force HTTPS" in site settings.

Notes: Netlify may give different IPs or prefer CNAME/ALIAS; always follow the exact records shown in the Netlify UI.

---

## Option B — GitHub Pages (no external hosting required)
Why: completely free and simple for static pages.

1. Push your code (see step 0 above).
2. In your repository on GitHub go to Settings → Pages.
  - Source: `main` branch, folder `/`.
3. Create a `CNAME` file in your repo root containing your custom domain:

```powershell
echo "easemygrowth.in" > CNAME
git add CNAME
git commit -m "Add CNAME for custom domain"
git push origin main
```

4. Configure DNS at your registrar with these GitHub Pages records:
  - A 185.199.108.153 -> @
  - A 185.199.109.153 -> @
  - A 185.199.110.153 -> @
  - A 185.199.111.153 -> @
  - CNAME `www` -> `mfcascap-hue.github.io`

5. After DNS propagates, GitHub Pages will validate your domain and issue HTTPS.

Notes: If you want `www` as primary, set CNAME to `www` and redirect the apex to `www` using the A records above. GitHub will show a verification status in Pages settings.

---

## Optional: Cloudflare Pages (if you want Cloudflare DNS) or Vercel
- Cloudflare Pages + Cloudflare DNS gives fast CDN + full DNS control. Change your domain nameservers to Cloudflare's and connect the repo.
- Vercel works similarly to Netlify for static sites and supports custom domains.

---

## Helpful files added to this repo
- `CNAME` — contains `easemygrowth.in` (used by GitHub Pages). See file in repo root.
- `netlify.toml` — simple config that helps Netlify serve a single-page app if needed (already committed).

---

## Troubleshooting & verification
- Use https://dnschecker.org to confirm records have propagated.
- If HTTPS isn't active after DNS looks correct, wait 10–30 minutes and re-check the Pages/Netlify UI.

---

If you'd like, I can do one of the following for you (pick one):

- I will generate the repository on GitHub and push your site (you'll run the push commands locally because I cannot use your Git credentials). I can provide the exact commands and confirm the repo content.
- I will prepare a set of copy/paste commands for PowerShell to create the remote, add `CNAME` and push everything — ready for you to run.
- I will connect the repo to Netlify and give the exact DNS records to paste into your registrar (you must add them in your registrar account).

Tell me which option you prefer and I will continue with step-by-step actions.
"# easemygrowth" 
"# easemygrowth" 
