country-dashboard/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   ├── layout/          # Layout components
│   │   ├── search/          # Search functionality
│   │   └── country/         # Country-specific components
│   ├── hooks/               # Custom React hooks
│   ├── services/            # API services
│   ├── utils/               # Utility functions
│   ├── styles/              # Global styles
│   ├── App.jsx              # Main app component
│   └── index.js             # App entry point
├── package.json
├── tailwind.config.js
└── README.md

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/country-dashboard.git
   cd country-dashboard

Install dependencies
bashnpm install

Start development server
bashnpm start

Open your browser
Navigate to http://localhost:3000

Build for Production
bashnpm run build
📱 Responsive Design
The application is optimized for multiple screen sizes:

Mobile: < 640px - Single column layout
Tablet: 640px - 1024px - 2 column grid
Desktop: 1024px - 1280px - 3 column grid
Large Desktop: 1280px - 1536px - 4 column grid
4K/Ultra-wide: > 1536px - 5 column grid

🎨 Customization
Themes
The application supports both light and dark themes with automatic system preference detection. Theme preference is persisted in localStorage.
Typography
Uses Inter font family with fallbacks:
cssfont-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
Colors
Primary color palette based on Tailwind's blue color scale with full dark mode support.
🌐 API Integration

Endpoint: https://restcountries.com/v3.1/all
Data Format: JSON
Error Handling: Network errors, API failures, and loading states
Caching: Client-side caching for improved performance

🔧 Configuration
Tailwind Config
javascriptmodule.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'system-ui', /* ... */],
      },
      // Custom animations and utilities
    },
  },
}
📊 Performance Optimizations

Lazy Loading: Images loaded only when needed
Efficient Filtering: Optimized search algorithms
Component Memoization: Prevents unnecessary re-renders
Bundle Splitting: Optimized build output

🧪 Testing
Run tests with:
bashnpm test
🚀 Deployment
Vercel
bashnpm run build
# Deploy to Vercel
Netlify
bashnpm run build
# Deploy build folder to Netlify
GitHub Pages
bashnpm install --save-dev gh-pages
npm run build
npm run deploy
🤝 Contributing

Fork the repository
Create a feature branch (git checkout -b feature/amazing-feature)
Commit your changes (git commit -m 'Add some amazing feature')
Push to the branch (git push origin feature/amazing-feature)
Open a Pull Request

📝 License
This project is licensed under the MIT License - see the LICENSE file for details.
🙏 Acknowledgments

REST Countries API for providing comprehensive country data
Tailwind CSS for the utility-first CSS framework
Lucide React for beautiful icons
Google Fonts for the Inter font family

📞 Support
If you have any questions or run into issues, please:

Check the existing issues
Create a new issue with detailed information
Contact the maintainers


Made with ❤️ by Abhishek
