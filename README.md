# My Portfolio Website

This is a Next.js website built in the Coderooms Portfolio Lab. Your texts, sections, colours and layout
come from **`content/site.json`**; the design and pages are in `components/` and `app/`.

## Put it on GitHub

1. Unzip this folder on your laptop.
2. Go to <https://github.com/new>, give the repository a name (for example `my-portfolio`),
   keep it **Public** or **Private**, and click **Create repository**.
   Do not tick "Add a README".
3. Either:
   - **Without Git installed:** on the new repository page click **"uploading an existing file"**,
     drag in *all the files and folders inside* the unzipped folder, then click **Commit changes**.
   - **With Git installed:** open a terminal in the unzipped folder and run:

     ```bash
     git init
     git add .
     git commit -m "My portfolio"
     git branch -M main
     git remote add origin https://github.com/<your-username>/my-portfolio.git
     git push -u origin main
     ```

## Host it on Vercel

1. Go to <https://vercel.com> and **Sign up / Log in with GitHub**.
2. Click **Add New... -> Project**, find your `my-portfolio` repository and click **Import**.
3. Vercel detects **Next.js** automatically. Do not change any settings; click **Deploy**.
4. After about a minute you get a public link like `https://my-portfolio-xyz.vercel.app`.

Every time you change a file on GitHub (for example `content/site.json`), Vercel rebuilds the site
automatically within a minute.

## Change things later

This is a normal Next.js project (App Router, plain JavaScript and CSS). You can change any file:

- `content/site.json` – your texts, sections, colours and layout choices
- `components/` – the building blocks of the page (`Site.jsx` renders the page, `Hero3D.jsx` the 3D header)
- `app/` – pages (`app/page.jsx` is the home page, `app/<name>/page.jsx` is `/<name>`), `layout.jsx` and `globals.css`

Installed packages you can use: `react`, `next`, `three`, `@splinetool/runtime`, `framer-motion`, `lucide-react`.


- **Text and sections:** edit `content/site.json` on GitHub (click the file, then the pencil icon).
- **Your photo:** put the image in the `public` folder (for example `public/profile.jpg`) and set
  `"photo": "/profile.jpg"` in `content/site.json`.
- **Section types you can use:** `text`, `tags`, `timeline`, `cards`, `list`, `stats`, `contact`.
- **Theme:** `layout` can be `classic`, `centered` or `split`; `background` can be `light` or `dark`;
  `font` can be `modern`, `classic`, `elegant` or `mono`.
- **3D header:** `effect3d` can be `none`, `particles`, `globe`, `waves` or `shapes` (an animated
  three.js background in your colours), or `spline` to show a 3D scene from spline.design (the kind
  used by 21st.dev 3D components): put the scene URL in `"spline"`, for example
  `https://prod.spline.design/<id>/scene.splinecode` or `https://my.spline.design/<name>`.

## Run it on your laptop (optional)

Needs Node.js 20 or newer:

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.
