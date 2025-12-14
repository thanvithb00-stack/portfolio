<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Thanvith B - Portfolio

A modern portfolio website built with React, TypeScript, Vite, and Tailwind CSS.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Deploy to Vercel

### Option 1: Deploy with Default Base Path (`/portfolio`)

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Vite and configure the build
4. Your app will be available at `https://your-domain.vercel.app/portfolio`

### Option 2: Deploy with Custom Base Path

1. In your Vercel project settings, go to **Environment Variables**
2. Add a new environment variable:
   - **Name:** `VITE_BASE_PATH`
   - **Value:** `/your-custom-path` (e.g., `/` for root, `/portfolio`, etc.)
3. Redeploy your application

### Option 3: Deploy to Root Path

To deploy to the root path (`/`), add `VITE_BASE_PATH=/` as an environment variable in Vercel, or set it in your `.env` file:

```bash
VITE_BASE_PATH=/
```

### Build Configuration

The project is configured with:
- **Base path:** Configurable via `VITE_BASE_PATH` environment variable (defaults to `/portfolio`)
- **Framework:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`

Vercel will automatically use these settings, but you can verify them in your project settings.

**Note:** If you change the `VITE_BASE_PATH` environment variable, make sure to update the `vercel.json` file to match your base path for proper routing.
