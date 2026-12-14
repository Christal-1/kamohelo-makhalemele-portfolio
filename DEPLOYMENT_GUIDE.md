# Kamohelo Portfolio - Quick Commands

## Project details

- Project folder:
  `C:\Users\christalhaines\Downloads\Kamohelo-Brand-Lab-Portfolio-Final\kamohelo-rebuild`
- GitHub repository:
  `Christal-1/kamohelo-makhalemele-portfolio`
- Branch:
  `main`
- Vercel project:
  `kamohelo-portfolio-preview`
- Live website:
  `https://kamohelo-portfolio-preview.vercel.app`

## Open the project

```powershell
cd "C:\Users\christalhaines\Downloads\Kamohelo-Brand-Lab-Portfolio-Final\kamohelo-rebuild"
```

## Start the website locally

```powershell
npm run dev
```

Open:

```text
http://localhost:3000
```

## Check updates before pushing

Check the branch:

```powershell
git branch --show-current
```

Check changed files:

```powershell
git status
```

Check the actual changes:

```powershell
git diff
```

## Push changes to GitHub

Stage all changes:

```powershell
git add .
```

Commit:

```powershell
git commit -m "Describe the website update"
```

Push to GitHub:

```powershell
git push origin main
```

Confirm the latest push:

```powershell
git status
git log -1 --oneline
```

## Validate before deployment

```powershell
npm run lint
npx tsc --noEmit
npm run build
```

## Deploy to Vercel

Deploy the existing project to production:

```powershell
npx vercel --prod --yes
```

The latest production link to use is:

```text
https://kamohelo-portfolio-preview.vercel.app
```

## Check Vercel deployment status

List Vercel projects:

```powershell
npx vercel project ls
```

Inspect a deployment:

```powershell
npx vercel inspect <deployment-url>
```

Wait until it is ready:

```powershell
npx vercel inspect <deployment-url> --wait
```

## Check environment variable

```powershell
npx vercel env ls
```

## Complete update sequence

```powershell
cd "C:\Users\christalhaines\Downloads\Kamohelo-Brand-Lab-Portfolio-Final\kamohelo-rebuild"

git status
git add .
git commit -m "Describe the website update"
git push origin main

npm run lint
npx tsc --noEmit
npm run build
npx vercel --prod --yes
```

Then open:

```text
https://kamohelo-portfolio-preview.vercel.app
```
