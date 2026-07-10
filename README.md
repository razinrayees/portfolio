# Razin Rayees Portfolio

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS. All content is editable from a built-in admin panel — no code changes needed. Firebase handles authentication and data storage; GitHub stores uploaded images.

## Features

- Built-in admin panel at `/admin` to edit all content (hero, about, projects, certificates, contact)
- Firebase Authentication secures the admin panel
- Firebase Firestore stores all site content in real time
- GitHub API stores uploaded images via a CDN
- Modern, responsive design with smooth animations
- SEO optimized with meta tags and sitemap
- Contact form via Formspree

## Tech Stack

- React 18, TypeScript, Vite
- Tailwind CSS
- Firebase (Authentication + Firestore)
- GitHub API (image hosting)
- Netlify (deployment)

## Quick Start

### 1. Fork the repository

Click the **Fork** button at the top right of this repository on GitHub. This creates a copy under your own GitHub account.

### 2. Clone your fork

```bash
git clone https://github.com/<YOUR_GITHUB_USERNAME>/portfolio.git
cd portfolio
npm install
```

### 3. Set up Firebase

1. Go to the [Firebase Console](https://console.firebase.google.com) and create a new project.
2. In **Project Settings > General > Your apps**, add a Web app (`</>`) and copy the config values (apiKey, authDomain, projectId, etc.).
3. In **Build > Authentication**, enable **Email/Password** sign-in method.
4. In **Build > Firestore Database**, create a database.
5. Under **Authentication > Users**, click **Add User** and enter an email and password. This is the account you'll use to log into the admin panel.

### 4. Set up GitHub (for image uploads)

1. Go to GitHub **Settings > Developer settings > Personal access tokens > Tokens (classic)**.
2. Click **Generate new token (classic)** and give it the `repo` scope.
3. Copy the token.
4. Create a public repository that will store uploaded images (or use an existing one).

### 5. Configure environment variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

Edit `.env`:

```env
# Firebase config (from Firebase Console > Project Settings)
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id

# GitHub config (from GitHub > Settings > Developer settings > Personal access tokens)
VITE_GITHUB_TOKEN=your_github_token
VITE_GITHUB_OWNER=your_github_username
VITE_GITHUB_REPO=your_image_repo_name
VITE_GITHUB_BRANCH=main
```

The `.env` file is gitignored and will never be committed. Never share your API keys.

### 6. Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the site.

### 7. Edit your content

Go to `http://localhost:5173/admin` and sign in with the Firebase user you created in step 5. From the admin panel you can edit everything:

- **Hero** — name, title, subtitle, background image
- **About** — bio, location, education, interests
- **Projects** — add, edit, remove projects with images and links
- **Certificates** — add providers, courses, and certificate links
- **Contact** — email, phone, social links, Formspree endpoint

Changes save instantly to Firebase Firestore and update on the live site in real time. Uploaded images are pushed to your GitHub repo and served via CDN.

## Build and Deploy

### Development

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run type-check   # Type check with TypeScript
```

### Netlify Deployment

#### Option 1: Git Integration (Recommended)

1. Push your code to your GitHub fork.
2. Connect your repository to Netlify.
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add your environment variables (all `VITE_FIREBASE_*` and `VITE_GITHUB_*` values) under **Site settings > Environment variables**.
6. Deploy automatically on every push.

#### Option 2: Manual Deployment

```bash
npm run build
```

Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop).

## Security Notes

- All API keys and tokens are stored in `.env`, which is gitignored and never committed.
- Firebase Authentication secures the admin panel — only users you create in Firebase can log in.
- The GitHub token only needs `repo` scope for image uploads.
- Never share your `.env` file or commit it to git.

## Project Structure

```
src/
├── components/
│   ├── admin/          # Admin panel (login, editor, image uploader)
│   ├── layout/         # Navigation, Footer
│   ├── sections/       # Hero, About, Projects, Certificates, Contact
│   └── ui/            # Reusable UI components (Button, Logo)
├── lib/                # Firebase, GitHub, SiteContext, utils
├── data/               # Default fallback data
└── types/              # TypeScript types
```

## Customization

See the [Customization Guide](docs/CUSTOMIZATION.md) for details on editing content via the admin panel, changing the theme, and configuring the contact form.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Razin Rayees**
- Website: [razinrayees.com](https://razinrayees.com)
- LinkedIn: [@razinrayees](https://linkedin.com/in/razinrayees)
- GitHub: [@razinrayees](https://github.com/razinrayees)
