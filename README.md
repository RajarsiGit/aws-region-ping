# 🚀 AWS Region Ping Tester

A real-time latency testing tool to help you find the fastest AWS EC2 region for your location. Test connectivity and response times across 30+ AWS regions worldwide with live results.

## ✨ Features

- **Sequential Testing** - Tests each AWS region synchronously with live progress updates
- **Real-time Sorting** - Results automatically sort by latency as each ping completes
- **Visual Feedback** - Color-coded latency indicators (green < 100ms, yellow < 250ms, red ≥ 250ms)
- **Comprehensive Coverage** - Tests all major AWS EC2 regions globally
- **Modern UI** - Clean, dark-themed interface built with Tailwind CSS

## 🛠️ Tech Stack

- **React 19** - Modern React with hooks
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **AWS EC2 Endpoints** - Direct connectivity testing to EC2 services

## 🚦 Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd aws-region-ping

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📋 How It Works

1. Click "Start Ping Test" to begin testing
2. The app sequentially pings each AWS EC2 region endpoint
3. Results appear in real-time as each test completes
4. The table automatically sorts by latency (fastest first)
5. Color-coded latency values help identify the best regions:
   - 🟢 Green: < 100ms (Excellent)
   - 🟡 Yellow: 100-249ms (Good)
   - 🔴 Red: ≥ 250ms (Fair)

## 🌍 Tested AWS Regions

The app tests all major AWS regions including:
- North America (US East, US West, Canada)
- South America (São Paulo)
- Europe (Ireland, London, Paris, Frankfurt, Stockholm, Milan, Zurich, Spain)
- Asia Pacific (Singapore, Tokyo, Seoul, Mumbai, Hong Kong, Osaka, Jakarta, Melbourne, Sydney, Hyderabad, Malaysia)
- Middle East (Bahrain, UAE)
- Africa (Cape Town)

## 🏗️ Project Structure

```
aws-region-ping/
├── src/
│   ├── App.jsx          # Main application component
│   ├── awsRegions.js    # AWS region configuration
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
└── package.json         # Project dependencies
```

## 🎨 Customization

### Adding New Regions

Edit `src/awsRegions.js` to add or remove regions:

```javascript
export const AWS_REGIONS = [
  { code: "us-east-1", name: "US East (N. Virginia)" },
  // Add more regions...
];
```

### Styling

The app uses Tailwind CSS. Customize the theme in `tailwind.config.js` or modify component styles directly in `App.jsx`.

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⚠️ Notes

- The app uses `mode: "no-cors"` for fetch requests, which means actual HTTP response codes are not accessible
- Latency is measured using `performance.now()` for accurate timing
- Results may vary based on your internet connection and geographic location
