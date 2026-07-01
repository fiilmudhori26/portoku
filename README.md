# Premium Developer Portfolio - Barr

A state-of-the-art, premium personal portfolio website designed for **Barr**, acting as a digital resume showcasing his unique background as a computer science university student (**Mahasiswa**), boarding school student (**Santri**), and aspiring **Web Developer / Content Creator**.

Built with a modern minimal Vercel/Linear-inspired aesthetic, featuring dynamic dark/light mode toggles, 3D mouse parallax interactive cards, mouse-trailing cursor glow effects, a validated contact form, and high-performance WCAG accessibility standards.

---

## 🛠️ Tech Stack & Utilities

- **Core Framework**: React (v19) + Vite (v8)
- **Styling**: Tailwind CSS (v3) + CSS variables (flexible theme controls)
- **Animations**: Framer Motion (elastic spring physics, stagger layouts, and layout animations)
- **Icons**: Lucide React + custom inline SVGs (for brand consistency)
- **Form Controls**: React Hook Form (validated form bounds)
- **Routing**: React Router DOM (v6)
- **SEO & Structure**: Robots, Sitemap, Open Graph, Twitter Cards, and Schema.org JSON-LD

---

## 📂 Project Directory Structure

```
porto/
├── public/
│   ├── favicon.svg      # Favicon asset
│   ├── resume.pdf       # Barr's professional resume (mock target)
│   ├── robots.txt       # Search engine indexing directives
│   └── sitemap.xml      # Site index mapping
├── src/
│   ├── assets/          # Static graphic mockups
│   ├── components/      # Reusable visual blocks
│   │   ├── AboutSection.jsx       # Personal values & profile summaries
│   │   ├── BlogModal.jsx          # Focus-trapped article reading portal
│   │   ├── BlogSection.jsx        # Article preview grid
│   │   ├── Button.jsx             # Shimmer-enabled semantic link button
│   │   ├── CertificatesSection.jsx# Credentials validation grid
│   │   ├── ContactSection.jsx     # Validated contact form
│   │   ├── CursorGlow.jsx         # Spring-based trailing cursor glow light
│   │   ├── EducationSection.jsx   # Side-by-side education cards
│   │   ├── ExperienceSection.jsx  # Professional work timeline
│   │   ├── Footer.jsx             # Social links & back-to-top floating anchor
│   │   ├── GlowCard.jsx           # 3D mouse parallax spotlight cards
│   │   ├── HeroSection.jsx        # Typographic entry, word rotator & floating nodes
│   │   ├── JourneySection.jsx     # Interactive 3-track timeline (Mahasiswa, Santri, Dev)
│   │   ├── Navbar.jsx             # Sticky glass header with mobile menu scroll locks
│   │   ├── ScrollProgress.jsx     # Visual scroll progress bar
│   │   └── SocialIcon.jsx         # Centralized social icons SVG registry
│   ├── constants/       # Site links, email, and social url definitions
│   ├── data/            # Static data sets (milestones, skills, projects)
│   ├── hooks/           # useTheme and useMousePosition trackers
│   ├── layouts/         # MainLayout app shell container
│   ├── pages/           # Home.jsx viewport page
│   ├── styles/          # index.css global variables & Tailwind entry
│   ├── utils/           # formatDate and truncateText helper utilities
│   ├── App.jsx          # Route mapping
│   └── main.jsx         # Render entry point
├── tailwind.config.js   # Tailwind custom configurations
├── postcss.config.js    # PostCSS configurations
└── package.json         # Scripts and project dependencies
```

---

## 📥 How to Install

1.  **Clone or navigate** into the project workspace directory:
    ```bash
    cd porto
    ```
2.  **Install dependencies** using npm:
    ```bash
    npm install
    ```

---

## 💻 How to Run (Local Development)

To start the Vite hot-reloading development server locally:
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your web browser.

To verify code compilation and build output sizing before publishing:
```bash
npm run build
```

---

## 📦 How to Deploy

The build output of this project is standard static HTML, CSS, and JS (compiled under the `/dist` folder). It is fully compatible with any modern static web hosting provider.

### 1. Deploy to Vercel (Recommended)

Vercel provides instant static builds with direct Git integration.

#### Option A: Vercel Dashboard (Web)
1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Sign in to [Vercel](https://vercel.com) and click **Add New** > **Project**.
3. Import your repository.
4. Set the **Framework Preset** to `Vite`.
5. Keep default settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click **Deploy**.

#### Option B: Vercel CLI (Command Line)
1. Run the Vercel initializer in your terminal:
   ```bash
   npx vercel
   ```
2. Log in and link the workspace to your Vercel account.
3. Keep default settings (Vercel automatically detects the Vite configuration).
4. Run `npx vercel --prod` to deploy live to production.

---

### 2. Deploy to Netlify

Netlify is another excellent option for hosting static Vite builds.

#### Option A: Netlify Dashboard (Web)
1. Push your repository to GitHub.
2. Log in to [Netlify](https://www.netlify.com) and click **Add new site** > **Import an existing project**.
3. Choose your Git provider and select the repository.
4. Configure Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **Deploy site**.

#### Option B: Drag and Drop
1. Compile the production assets locally:
   ```bash
   npm run build
   ```
2. Log in to the Netlify dashboard.
3. Drag the compiled `dist` folder directly onto the upload dropzone in the Netlify site panel.

---

### 3. Deploy to GitHub Pages

To publish the website as a static page under `https://<your-username>.github.io/<repo-name>`:

1.  **Install the gh-pages tool** as a development dependency:
    ```bash
    npm install -D gh-pages
    ```
2.  **Update `package.json`**:
    *   Add a `homepage` key mapping your page target:
        ```json
        "homepage": "https://<your-username>.github.io/<repo-name>",
        ```
    *   Add deployment scripts under the `scripts` object:
        ```json
        "scripts": {
          "predeploy": "npm run build",
          "deploy": "gh-pages -d dist",
          ...
        }
        ```
3.  **Run the deploy command**:
    ```bash
    npm run deploy
    ```
    This script automatically runs a production compile and pushes the contents of the `/dist` directory directly to a new `gh-pages` branch on your GitHub repository.
