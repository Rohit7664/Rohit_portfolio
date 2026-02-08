# Rohit Kumar - Portfolio

> Full Stack Developer specializing in MERN Stack and Spring Boot

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://rohitkumar-portfolio.vercel.app/)
[![Built with React](https://img.shields.io/badge/React-19.2.0-blue)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-purple)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.19-cyan)](https://tailwindcss.com/)

## 🚀 Live Demo

Visit the live portfolio: [https://rohitkumar-portfolio.vercel.app/](https://rohitkumar-portfolio.vercel.app/)

## 📋 Features

- ✨ Modern, responsive design with dark/light theme
- 🎨 Smooth animations with Framer Motion
- 📱 Fully responsive across all devices (mobile, tablet, desktop)
- 🎯 Interactive 3D elements and particle effects
- 🚀 Optimized performance with Vite
- 🎭 Custom cursor and engaging UI/UX
- 📧 Contact form integration ready

## 🛠️ Tech Stack

- **Frontend:** React 19.2.0
- **Build Tool:** Vite 7.2.4
- **Styling:** Tailwind CSS 3.4.19
- **Animations:** Framer Motion
- **Icons:** React Icons, Lucide React
- **3D Graphics:** Three.js, React Three Fiber
- **Routing:** React Router DOM

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Rohit7664/portfolio.git
   cd portfolio/frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables (optional)**

   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

## 🏗️ Build & Deploy

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

### Deploy to Vercel (Recommended)

**Option 1: CLI Deployment**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

**Option 2: GitHub Integration**

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and deploy

### Deploy to Netlify

**Option 1: Drag & Drop**

1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag the `dist` folder to deploy

**Option 2: CLI Deployment**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod
```

## 📁 Project Structure

```
frontend/
├── public/              # Static assets
│   └── robots.txt      # SEO configuration
├── src/
│   ├── assets/         # Images, icons, media
│   ├── Components/     # Reusable components
│   ├── context/        # React context (theme)
│   ├── pages/          # Page components
│   ├── App.jsx         # Main app component
│   ├── index.css       # Global styles
│   └── main.jsx        # Entry point
├── .env.example        # Environment variables template
├── index.html          # HTML template with SEO tags
├── vercel.json         # Vercel deployment config
├── vite.config.js      # Vite configuration
└── package.json        # Dependencies
```

## 🎨 Customization

### Update Personal Information

1. **Meta Tags:** Edit `index.html` to update SEO information
2. **Content:** Modify components in `src/pages/` directory
3. **Theme Colors:** Adjust colors in `tailwind.config.js` and `index.css`
4. **Assets:** Replace images in `src/assets/` directory

### Environment Variables

Create a `.env` file based on `.env.example`:

```env
VITE_API_URL=your_backend_api_url
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## 📱 Responsive Breakpoints

- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

All components are optimized for these breakpoints with mobile-first design.

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌟 Performance

- ⚡ Lighthouse Score: 95+ (Performance)
- 📱 Fully responsive design
- 🎯 Optimized assets and code splitting
- 🚀 Fast page load times

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Rohit Kumar**

- Portfolio: [https://rohitkumar-portfolio.vercel.app/](https://rohitkumar-portfolio.vercel.app/)
- GitHub: [@Rohit7664](https://github.com/Rohit7664)
- LinkedIn: [Rohit Kumar](https://www.linkedin.com/in/rohit-kumar-0707/)

## 🙏 Acknowledgments

- Design inspiration from modern portfolio trends
- Icons from React Icons and Lucide React
- Animations powered by Framer Motion
- 3D effects using Three.js

---

⭐ Star this repo if you find it helpful!
