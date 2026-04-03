<p align="center">
  <h1 align="center">💰 FinFlow AI</h1>
  <p align="center">
    <strong>AI-Powered Financial Management Dashboard</strong>
  </p>
  <p align="center">
    A premium, production-ready fintech dashboard built with React, featuring intelligent financial insights, automated workflows, and a sophisticated dark-themed interface.
  </p>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?style=flat-square&logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-6.3-646CFF?style=flat-square&logo=vite" alt="Vite" />
  <img src="https://img.shields.io/badge/Supabase-Backend-3FCF8E?style=flat-square&logo=supabase" alt="Supabase" />
</p>

---

## ✨ Features

### 📊 Core Modules
- **Dashboard** — Real-time financial overview with interactive charts and KPI cards
- **Accounting** — Transaction management, journal entries, and financial reports
- **Inventory** — Stock tracking, product management, and inventory analytics
- **Payroll** — Employee salary processing, tax deductions, and pay slip generation
- **Tax Compliance** — GST/TDS management, deadline tracking, and compliance monitoring
- **Investments** — Portfolio management with returns tracking and diversification analysis

### 🧠 AI-Powered Insights
- Smart financial recommendations based on spending patterns
- Automated payment scheduling and recurring payment management
- Intelligent tax optimization suggestions

### 🎨 Premium UI/UX
- **Dark Mode** — Sophisticated dark-themed interface with `#0B0F1A` base palette
- **Design System** — Consistent typography, spacing, and shadow hierarchy
- **Micro-animations** — Subtle hover effects, card lifts, and smooth transitions
- **Responsive** — Fully responsive layout across all screen sizes

### 🔐 Authentication & Security
- Session-based auth with bcrypt password hashing
- Multi-tenant data isolation by company
- Secure login/signup with social login options (Google, Facebook, X)

### 🛠 Additional Tools
- **GST Calculator** — Quick GST computation tool
- **Quick Billing** — Rapid invoice generation
- **Quick Invoice** — Streamlined invoicing workflow
- **Recurring Payments** — Automated payment scheduling

---

## 🏗 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, TypeScript |
| **Styling** | Tailwind CSS v4, CSS Variables |
| **UI Components** | Radix UI, shadcn/ui, Lucide Icons |
| **Charts** | Recharts |
| **Build Tool** | Vite 6.3 |
| **Backend** | Supabase (Edge Functions, KV Store) |
| **Auth** | Custom session-based with bcrypt |

---

## 📁 Project Structure

```
FinFlow AI/
├── public/                  # Static assets
├── src/
│   ├── assets/              # Images and media files
│   ├── components/
│   │   ├── ui/              # Reusable UI primitives (48 components)
│   │   ├── figma/           # Figma-exported components
│   │   ├── Dashboard.tsx    # Main dashboard
│   │   ├── Accounting.tsx   # Accounting module
│   │   ├── Inventory.tsx    # Inventory management
│   │   ├── Payroll.tsx      # Payroll processing
│   │   ├── TaxCompliance.tsx # Tax management
│   │   ├── Investments.tsx  # Investment tracking
│   │   ├── Layout.tsx       # App shell & sidebar
│   │   ├── Login.tsx        # Authentication - login
│   │   ├── SignUp.tsx       # Authentication - registration
│   │   └── ...              # Other feature components
│   ├── styles/
│   │   └── globals.css      # Design tokens & global styles
│   ├── supabase/            # Supabase edge functions
│   ├── utils/               # Helper utilities & API layer
│   ├── App.tsx              # Root component & routing
│   ├── main.tsx             # Entry point
│   └── index.css            # CSS entry
├── docs/                    # Project documentation
├── index.html               # HTML entry point
├── vite.config.ts           # Vite configuration
├── package.json             # Dependencies & scripts
└── .gitignore               # Git exclusions
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.0
- **npm** ≥ 9.0

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/finflow-ai.git
cd finflow-ai

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:3000**.

### Build for Production

```bash
npm run build
```

The production bundle will be output to the `build/` directory.

---

## 🎨 Design System

FinFlow AI uses a custom design token system defined in `src/styles/globals.css`:

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `#0B0F1A` | App background |
| `--card` | `#111827` | Card surfaces |
| `--primary` | Indigo 500 | Primary actions |
| `--shadow-card` | Subtle depth | Card elevation |
| `--radius` | `0.625rem` | Border radius |

### Design Principles
- **No glow/neon effects** — Depth via subtle shadows only
- **Consistent borders** — `border-border` with 8% opacity
- **Premium buttons** — Indigo-to-purple gradient with scale hover
- **Typography hierarchy** — Tight tracking, bold headings, muted labels

---

## 📄 Documentation

Detailed documentation is available in the `docs/` directory:

- [Authentication Guide](docs/AUTHENTICATION_GUIDE.md) — Login/signup flow and API reference
- [Authentication Overview](docs/AUTHENTICATION_COMPLETE.md) — Architecture and security details
- [Database Documentation](docs/DATABASE_DOCUMENTATION.md) — Schema and data models
- [Database Setup](docs/DATABASE_SETUP_COMPLETE.md) — Initial setup instructions

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📜 License

This project is private and proprietary.

---

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) — UI component library (MIT License)
- [Radix UI](https://www.radix-ui.com/) — Accessible component primitives
- [Lucide](https://lucide.dev/) — Beautiful icon set
- [Recharts](https://recharts.org/) — Composable charting library
- [Unsplash](https://unsplash.com/) — Photography (Unsplash License)

---

<p align="center">
  Built with ❤️ using React, TypeScript, and Tailwind CSS
</p>