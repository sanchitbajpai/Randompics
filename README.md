# 🐱 Random Cat Viewer

A modern web application that displays random cat images with fun facts, smooth animations, and a favorites system.

## ✨ Features

- 🎲 **Random Cat Images** - Fetches fresh cat photos from a public API
- 📝 **Cat Facts** - Learn fun facts about cats with each image
- ❤️ **Favorites System** - Save your favorite cats locally
- 🎨 **Smooth Animations** - Fade-in effects and elegant transitions
- 📊 **Stats Tracking** - Keep count of loaded and favorite cats
- 📱 **Mobile Optimized** - Fully responsive design with Tailwind CSS
- ⚡ **Error Handling** - Graceful error messages and fallbacks

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/Randompics.git
   cd Randompics
   ```

2. **Open in browser** - Simply open `index.html` in your browser or use a local server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (with http-server)
   npx http-server
   ```

3. **Visit** `http://localhost:8000` and start exploring cats! 🐾

## 📦 Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Tailwind CSS for styling, custom animations
- **JavaScript (ES6+)** - Async/await, localStorage API
- **APIs Used**:
  - [FreeAPI - Random Cat](https://api.freeapi.app/api/v1/public/cats/cat/random)
  - [Cat Facts API](https://cat-fact.herokuapp.com/facts)

## 🎯 How to Use

1. **View Cats** - Click "New Cat ➡️" to fetch a random cat image
2. **Read Facts** - Each cat comes with an interesting fact
3. **Save Favorites** - Click the heart 🤍 to save a cat (turns ❤️ when saved)
4. **View Collection** - Click "View Favorites ❤️" to see all saved cats
5. **Remove from Favorites** - Hover over a favorite and click ✕ to delete

## 🎨 Customization

You can easily customize the app:

- **Colors**: Modify Tailwind classes in `index.html`
- **Animation Speed**: Edit `@keyframes` duration in the `<style>` tag
- **API Limits**: Adjust cat facts frequency in `app.js`

## 🐛 Troubleshooting

**Cats not loading?**
- Check your internet connection
- Verify the API endpoints are accessible
- Open browser console (F12) for error details

**Favorites not saving?**
- Ensure localStorage is enabled in your browser
- Check private/incognito mode restrictions

## 🌍 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and import your repository
4. Click "Deploy" - that's it!

### Deploy to GitHub Pages

1. Go to your repository settings
2. Enable "GitHub Pages" under the "Pages" section
3. Select the main branch as source
4. Your site will be live at `https://username.github.io/Randompics`

### Deploy to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click "Import an existing project"
3. Connect your GitHub repository
4. Click "Deploy"

## 📋 Checklist

- ✅ Live hosted link (use Vercel/GitHub Pages)
- ✅ GitHub repository
- ✅ Clean, modern UI with gradient
- ✅ Works without errors
- ✅ Loading & error states
- ✅ Smooth fade animations
- ✅ Cat facts integration
- ✅ localStorage favorites system
- ✅ Mobile responsive
- ✅ Stats tracking

## 📄 License

MIT License - Feel free to use this project for personal or professional purposes.

## 🤝 Contributing

Found a bug or have a feature idea? Feel free to open an issue or submit a pull request!

---

**Built with ❤️ and 🐱 paws**