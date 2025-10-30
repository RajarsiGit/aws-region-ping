# AWS Region Ping Tester - Developer Documentation

## Project Overview

A React-based web application that performs real-time latency testing across AWS EC2 regions to help users identify the fastest region for their location. The tool sequentially tests 30+ AWS regions and displays results with live updates and automatic sorting.

## Architecture

### Technology Stack

- **Frontend Framework**: React 19 with hooks
- **Build Tool**: Vite 7.1.7
- **Styling**: Tailwind CSS 3.4.14
- **Language**: JavaScript (ES6+)
- **Testing Method**: HTTP fetch to AWS EC2 endpoints

### Core Components

#### App.jsx (Main Component)
Location: `src/App.jsx`

The primary React component that manages the entire application state and UI.

**Key State Variables:**
- `results` - Array of ping test results with latency data
- `loading` - Boolean flag for test in progress

**Key Functions:**
- `testPing()` - Main async function that orchestrates the sequential ping testing
  - Iterates through AWS_REGIONS array
  - Uses `performance.now()` for accurate timing
  - Fetches EC2 endpoint with `mode: "no-cors"`
  - Updates results in real-time with auto-sorting by latency

**UI Structure:**
- Header with title
- Start/Stop button (disabled during testing)
- Results table with columns: Region, Code, Latency, Status
- Color-coded latency indicators:
  - Green: < 100ms
  - Yellow: 100-249ms
  - Red: >= 250ms

#### awsRegions.js (Configuration)
Location: `src/awsRegions.js`

Exports `AWS_REGIONS` constant array containing region metadata.

**Region Object Structure:**
```javascript
{
  name: "Human-readable region name",
  code: "aws-region-code"
}
```

**Coverage:**
- 30+ active AWS regions
- Organized by geographic area (North America, South America, Europe, Africa, Middle East, Asia Pacific)
- GovCloud regions included
- China regions commented out (require special AWS account)

## Technical Implementation

### Ping Methodology

1. **Endpoint Construction**: `https://ec2.${region.code}.amazonaws.com/ping`
2. **Timing**: Uses `performance.now()` for sub-millisecond precision
3. **Request Mode**: `no-cors` fetch mode (bypasses CORS but limits response access)
4. **Sequential Processing**: Tests one region at a time to avoid overwhelming the client
5. **Real-time Updates**: Uses React state setter with functional update pattern

### CORS Handling

The application uses `mode: "no-cors"` in fetch requests, which has important implications:
- Cannot access HTTP response codes
- Cannot read response body
- Timing measurement still works
- Success determined by request completion time
- Both successful and failed requests are timed

### Performance Considerations

- **Sequential vs Parallel**: Deliberately uses sequential testing to:
  - Prevent browser connection limits
  - Ensure accurate timing per region
  - Avoid overwhelming client network
  - Provide progressive visual feedback

- **State Optimization**: Uses functional setState to ensure correct order when updating results rapidly

## File Structure

```
aws-region-ping/
├── src/
│   ├── App.jsx              # Main React component (87 lines)
│   ├── awsRegions.js        # Region configuration (51 lines)
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles and Tailwind directives
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── eslint.config.js         # ESLint configuration
├── postcss.config.js        # PostCSS configuration
└── README.md                # User documentation
```

## Development Workflow

### Local Development

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (Vite HMR)
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Key Dependencies

**Production:**
- react: ^19.1.1
- react-dom: ^19.1.1

**Development:**
- @vitejs/plugin-react: ^5.0.4
- tailwindcss: ^3.4.14
- eslint: ^9.36.0
- vite: ^7.1.7

## Modification Patterns

### Adding New Regions

Edit `src/awsRegions.js`:
```javascript
{ name: "Region (Location)", code: "region-code-1" }
```

Ensure the region code matches AWS's official region identifier.

### Changing Latency Thresholds

Modify the conditional rendering in `App.jsx:68-74`:
```javascript
r.latency < 100 ? "text-green-400"    // Excellent
: r.latency < 250 ? "text-yellow-400" // Good
: "text-red-400"                      // Fair
```

### Customizing Styling

The app uses Tailwind utility classes. Main styling sections:
- Container: `.min-h-screen.bg-gray-950` (dark theme)
- Button: `.bg-emerald-600.hover:bg-emerald-700`
- Table: Alternating row colors with `.odd:bg-gray-900.even:bg-gray-800`

## Known Limitations

1. **CORS Restrictions**: Cannot access actual HTTP status codes due to `no-cors` mode
2. **Browser Variations**: Timing accuracy may vary between browsers
3. **Network Conditions**: Results dependent on user's internet connection and ISP routing
4. **DNS Caching**: Subsequent tests may show improved times due to DNS caching
5. **China Regions**: Require special AWS accounts and are commented out by default
6. **No Parallel Testing**: Sequential approach means full test takes 30-90 seconds depending on network

## Future Enhancement Ideas

- Add retry mechanism for failed pings
- Implement parallel testing with configurable concurrency
- Add historical data tracking and charts
- Include region selection/filtering
- Add export functionality (CSV, JSON)
- Implement WebSocket-based testing for more accurate latency
- Add geolocation to suggest nearest regions
- Include pricing information per region
- Add dark/light theme toggle
- Implement service worker for offline capability

## Browser Compatibility

- Modern browsers with ES6+ support
- Fetch API support required
- Performance API support required
- Tested on: Chrome, Firefox, Edge, Safari

## License

MIT License - Open source and available for modification and distribution.
