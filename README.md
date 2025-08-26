<!-- filepath: /home/txusif/Desktop/projects/wishlist-extension/README.md -->
# Wishlist Aggregator Browser Extension

A modern browser extension built with React, TypeScript, and Tailwind CSS that seamlessly integrates with your [Wishlist Aggregator](https://sabchahiye.netlify.app/) web application. Add products to your wishlist directly from any supported e-commerce site with just one click.


## ✨ Features

- **🛒 One-Click Add** - Add products to your wishlist directly from product pages
- **🏪 Multi-Store Support** - Works with Amazon, Flipkart, Myntra, and more
- **🎯 Smart Detection** - Automatically extracts product details (name, price, image)
- **💎 Modern UI** - Beautiful dark theme with smooth animations
- **📱 Responsive Design** - Works seamlessly across all screen sizes
- **🔒 Secure Integration** - Uses your existing Supabase authentication
- **⚡ Real-time Sync** - Instantly syncs with your main wishlist application
- **🎨 Consistent Design** - Matches your main application's design language

## 🎯 Supported E-commerce Sites

| Site         | Status         | Product Detection | Price Extraction | Image Detection |
|--------------|----------------|------------------|------------------|-----------------|
| Amazon | ✅             | ✅               | ✅               | ✅              |
| Flipkart     | ✅             | ✅               | ✅               | ✅              |
| Myntra       | ✅             | ✅               | ✅               | ✅              |
| Ajio         | 🚧 Coming Soon | -                | -                | -               |
| Nykaa        | 🚧 Coming Soon | -                | -                | -               |

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Chrome/Edge browser
- Active [Wishlist Aggregator](https://sabchahiye.netlify.app/) account

### Installation for Development

1. **Clone the repository**
```bash
git clone https://github.com/txusif/wishlist-extension.git
cd wishlist-extension
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment**
```bash
cp .env.example .env
```

Update `.env` with your Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Build the extension**
```bash
npm run build
```

5. **Load in Chrome**
- Open `chrome://extensions/`
- Enable "Developer mode"
- Click "Load unpacked"
- Select the `dist` folder

## 🛠️ Development

### Project Structure

```
wishlist-extension/
├── src/
│   ├── components/          # React components
│   ├── content-scripts/     # Site-specific scripts
│   ├── popup/              # Extension popup
│   ├── background/         # Background scripts
│   ├── utils/              # Utility functions
│   └── types/              # TypeScript types
├── public/                 # Static assets
├── dist/                   # Build output
└── manifest.json          # Extension manifest
```

### Available Scripts

```bash
# Development build with hot reload
npm run dev

# Production build
npm run build

# Lint code
npm run lint

# Preview production build
npm run preview
```

### Tech Stack

- **Frontend**: React 18, TypeScript 5.0+
- **Styling**: Tailwind CSS v4.0
- **Build Tool**: Vite 5.0+
- **Extension Framework**: @crxjs/vite-plugin
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Icons**: Lucide React

## 🔧 Configuration

### Content Scripts

Each supported site has its own content script that handles product detection:

```javascript
// Example: Amazon product detection
function extractProductData(): ProductData | null {
  const name = document.querySelector('#productTitle')?.textContent?.trim();
  const priceElement = document.querySelector('.a-price-whole');
  const price = priceElement ? parseFloat(priceElement.textContent?.replace(/[^0-9.]/g, '') || '0') : 0;
  
  return {
    name,
    link: window.location.href,
    source: 'Amazon',
    price,
    category: 'Electronics',
    priority: 'Medium'
  };
}
```

### Adding New Sites

1. Create a new content script in `src/content-scripts/`
2. Add site patterns to `manifest.json`
3. Implement the product extraction logic
4. Update the supported sites list

## 🔐 Authentication

The extension integrates with your existing Wishlist Aggregator authentication. Users need to:

1. Log in to the main web application
2. The session is automatically synced with the extension
3. Extension uses the same Supabase session for API calls

## 📱 Usage

1. **Navigate** to a supported e-commerce site
2. **Open** any product page
3. **Click** the extension icon in your browser toolbar
4. **Review** the auto-detected product information
5. **Customize** category and priority if needed
6. **Click** "Add to Wishlist"

![Usage Demo](https://via.placeholder.com/400x300/667eea/ffffff?text=Extension+Demo)

## 🧪 Testing

### Manual Testing

1. Build the extension: `npm run build`
2. Load in Chrome developer mode
3. Test on different product pages:
   - Amazon: Any `/dp/` or `/gp/product/` URL
   - Flipkart: Any `/p/` URL
   - Myntra: Any product page ending with `/buy`

### Automated Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 📦 Production Build

### Building for Release

```bash
# Create production build
npm run build

# Compress for store submission
npm run package
```

### Chrome Web Store Deployment

1. Update version in `manifest.json`
2. Run `npm run build`
3. Zip the `dist` folder
4. Upload to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/developer/dashboard)

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `npm test`
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

### Code Style

- **TypeScript** for type safety
- **ESLint** + **Prettier** for code formatting
- **Conventional Commits** for commit messages
- **Component-based** architecture

## 🐛 Troubleshooting

### Common Issues

**Extension not detecting products:**
- Ensure you're on a product page (not search/category page)
- Check if the site is supported
- Try refreshing the page

**Authentication errors:**
- Log in to the main Wishlist Aggregator app first
- Clear extension storage and try again

**Build failures:**
- Clear node_modules: `rm -rf node_modules && npm install`
- Update dependencies: `npm update`

### Debug Mode

Enable debug logging:
```bash
# Development build with debug logs
VITE_DEBUG=true npm run dev
```

## 📋 Roadmap

- [ ] **Firefox Support** - Mozilla Add-ons compatibility
- [ ] **Safari Support** - Safari Web Extensions
- [ ] **More E-commerce Sites** - Ajio, Nykaa, BigBasket
- [ ] **Price Tracking** - Automated price drop notifications
- [ ] **Bulk Import** - Import from existing wishlists
- [ ] **Offline Support** - Queue items when offline
- [ ] **Analytics** - Usage tracking and insights

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Tailwind Labs** for the amazing CSS framework
- **Supabase** for the backend infrastructure
- **Lucide** for the beautiful icons
- **React Team** for the excellent framework
- **Vite Team** for the lightning-fast build tool

## 📞 Support

- **GitHub Issues**: [Report bugs or request features](https://github.com/txusif/wishlist-extension/issues)
- **Documentation**: [Full documentation](https://sabchahiye.netlify.app/)
- **Email**: support@wishlistapp.com

## 🔗 Related Projects

- [Wishlist Aggregator Web App](https://github.com/txusif/wishlist) - Main web application
- [Wishlist API](https://github.com/txusif/wishlist) - Backend API documentation

---

**Made with ❤️ by [txusif](https://github.com/txusif)**

*If you found this project helpful, please consider giving it a ⭐ on GitHub!*