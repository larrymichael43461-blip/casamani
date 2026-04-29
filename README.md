# PrimeTrade - Modern Broker Dashboard

A fully functional, simulated trading platform built with React, Tailwind CSS, and Recharts. This is a **100% client-side application** with no backend server, designed to be deployed directly on Vercel.

## Features

### 🎯 Core Features
- **Landing Page**: Hero section, features showcase, pricing tiers, and CTAs
- **Authentication**: Simulated login/signup with localStorage persistence
- **Dashboard**: Account balance, profit/loss stats, recent trades table
- **Trading Interface**: Buy/sell orders, real-time charts, market data
- **Deposit/Withdraw**: Simulated fund management
- **Settings**: User profile, security, notifications

### 🎨 Design
- **Dark Theme**: Navy/black background with cyan and green neon accents
- **Modern UI**: Clean, professional fintech design
- **Responsive**: Fully mobile-responsive layout
- **Smooth Animations**: Fluid transitions and hover effects

### 📊 Technical Stack
- **React 19**: Latest React with hooks
- **Tailwind CSS 4**: Utility-first styling with OKLCH colors
- **Recharts**: Beautiful, responsive charts
- **Lucide React**: Modern icon library
- **Wouter**: Lightweight client-side routing
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Type check
pnpm check
```

## Project Structure

```
broker-dashboard/
├── client/
│   ├── public/              # Static assets (favicon, robots.txt)
│   ├── src/
│   │   ├── api/             # Simulated API routes
│   │   │   ├── login.ts
│   │   │   ├── signup.ts
│   │   │   ├── trades.ts
│   │   │   └── mock-server.ts
│   │   ├── components/      # Reusable UI components
│   │   ├── contexts/        # React contexts
│   │   ├── hooks/           # Custom hooks
│   │   ├── lib/             # Utilities
│   │   ├── pages/           # Page components
│   │   │   ├── Landing.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Signup.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Trading.tsx
│   │   │   ├── Deposit.tsx
│   │   │   ├── Withdraw.tsx
│   │   │   └── Settings.tsx
│   │   ├── App.tsx          # Main app component
│   │   ├── main.tsx         # Entry point
│   │   └── index.css        # Global styles & theme
│   └── index.html
├── package.json
├── vercel.json              # Vercel deployment config
└── README.md
```

## API Routes (Simulated)

All API routes are simulated using localStorage and in-memory data:

- `POST /api/login` - User authentication
- `POST /api/signup` - User registration
- `GET /api/trades` - Fetch user trades
- `POST /api/trades` - Create new trade
- `GET /api/user` - Fetch user profile

## Demo Credentials

### Pre-configured Users
- **Email**: john@example.com | **Password**: password123
- **Email**: jane@example.com | **Password**: password456

### Demo Account
Click "Demo Account" button on login/signup pages to access with demo data.

## Deployment

### Deploy to Vercel

```bash
# Push to GitHub
git push origin main

# Deploy via Vercel CLI
vercel

# Or connect GitHub repo to Vercel dashboard
# https://vercel.com/new
```

### Environment Variables
No environment variables required for this static deployment.

## Design System

### Color Palette
- **Background**: `#0a0e27` (Dark Navy)
- **Primary**: `#00d9ff` (Cyan)
- **Secondary**: `#00ff88` (Green)
- **Accent**: `#00d9ff` (Cyan)
- **Destructive**: `#ff3333` (Red)

### Typography
- **Font**: System fonts (Inter fallback)
- **Display**: Bold, large headings
- **Body**: Regular, readable text

### Components
- **Buttons**: Neon glow effects, smooth transitions
- **Cards**: Subtle borders, dark backgrounds
- **Charts**: Cyan/green gradients

## Key Features Implementation

### Authentication
- Simulated login/signup with email validation
- Password strength validation
- localStorage-based session management
- Demo account quick access

### Trading
- Buy/sell order interface
- Real-time chart visualization
- Multiple trading pairs (BTC, ETH, XRP, ADA)
- Order history tracking

### Dashboard
- Account balance overview
- Profit/loss statistics
- Recent trades table
- Quick action buttons

## Performance Optimizations

- Lazy loading of routes
- Optimized chart rendering
- Efficient state management
- Minimal bundle size

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Limitations

This is a **simulated trading platform** for demonstration purposes:
- No real financial transactions
- No actual market data
- Data stored in localStorage (not persistent across devices)
- No backend server

## Future Enhancements

- Real market data integration
- WebSocket for live updates
- Advanced charting with TradingView
- Mobile app version
- Dark/light theme toggle
- Multi-language support

## License

MIT License - feel free to use this project as a template.

## Support

For issues or questions, please refer to the project documentation or create an issue in the repository.

---

**Note**: This is a simulated trading platform. No real funds are involved. Always use caution with real trading applications and never share sensitive credentials.
