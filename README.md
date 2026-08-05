# 💚 Coinest — Next-Gen Financial Management Dashboard

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-8.2-purple?logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38BDF8?logo=tailwind-css)
![Recharts](https://img.shields.io/badge/Recharts-3.10-22C55E)
![License](https://img.shields.io/badge/License-MIT-green)

**Coinest** is a state-of-the-art, high-fidelity Fintech Dashboard web application crafted with **React 18**, **Vite**, and **Tailwind CSS**. Built around a signature modern sage-green design system (`#1E4841`, `#BBF49C`), Coinest offers an intuitive, pixel-perfect user experience with interactive charts, non-overlapping gauge gauges, and rich multi-page navigation.

---

## 🚀 Key Features & Modules

### 📊 1. Core Analytics & Overview Dashboard
- **Portfolio Tracking**: Real-time breakdown of total balance, monthly income, expenses, and net savings.
- **Interactive Stepped Line Chart**: Recharts `stepAfter` curve rendering portfolio growth with gradient area fills (`#BBF49C`) and floating dark tooltips.
- **Assets Allocation Arc Chart**: Custom SVG semi-donut gauge arc chart with 18° polar angle gaps preventing color overlaps.

### 📬 2. Inbox & Communication Center
- **2-Column Split Reader View**: Left email preview list with active item soft sage green highlights (`#EBF4EC`) and right detailed email reader.
- **Embedded Financial Widgets**: Interactive Budget Category Donut Chart, Spending Limit progress bars, and Finance Quality Score widget (`92% Excellent`).

### 🎁 3. Promos & Promo Details Page
- **4x3 Responsive Promos Grid**: 12 promotional offer cards matching high-fidelity desktop UI specs with search, category filters, and sorting.
- **Dedicated Promo Details View**: Deep-dive offer view featuring an enlarged hero banner, voucher code copy pills (`TRAVEL3X`, `GOTRAVEL`), terms & conditions, and related promotions.

### 💡 4. Insights & Article Reader
- **Curated Articles Feed**: Featured articles, recent posts, popular insights, and recommended reads categorized by topic (*Stock Market*, *Crypto*, *Tax Planning*, *Real Estate*).
- **Insight Details Reader View**: Full article view with table of contents outline, share widgets, author credentials, quote callout boxes, and related content grids.

### 💳 5. Payments, Transfers, Cards & Invoices
- **Quick Money Transfers**: Recipient list, payment amount calculator, and multi-step transfer confirmation.
- **Cards & Saving Plans**: Digital card management and target savings progress goals.

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **React 18** | UI Component Architecture & State Management |
| **Vite** | Lightning-Fast Next-Gen Build Tool & Dev Server |
| **Tailwind CSS** | Custom Utility-First Design System & Responsive Layouts |
| **Recharts** | Interactive Financial Data Visualization & Line/Bar/Donut Charts |
| **Lucide React** | Modern Pixel-Perfect Vector UI Icons |

---

## 💻 Getting Started

Follow these simple steps to get the project up and running on your local machine:

### Prerequisites
Make sure you have **Node.js** (v18 or higher) installed on your system.

### 1. Clone the Repository
```bash
git clone https://github.com/Abdullah-Tahir-SE/Coinest.git
cd Coinest
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173` to view the application live!

### 4. Build for Production
```bash
npm run build
```

---

## 📁 Project Structure

```dir
coinest-dashboard/
├── public/                  # Public static assets & favicons
├── src/
│   ├── assets/              # Images & UI vector illustrations
│   ├── components/          # Reusable UI components (Sidebar, Footer, etc.)
│   ├── pages/               # Page views
│   │   ├── DashboardPage.jsx
│   │   ├── CardsPage.jsx
│   │   ├── InboxPage.jsx
│   │   ├── InsightDetailsPage.jsx
│   │   ├── InsightsPage.jsx
│   │   ├── InvestmentsPage.jsx
│   │   ├── InvoicesPage.jsx
│   │   ├── PaymentPage.jsx
│   │   ├── PromoDetailsPage.jsx
│   │   ├── PromosPage.jsx
│   │   ├── SavingPlansPage.jsx
│   │   ├── TransactionsPage.jsx
│   │   └── TransferPage.jsx
│   ├── App.jsx              # Main App Router & Layout Shell
│   ├── main.jsx             # React Application Entrypoint
│   └── index.css            # Tailwind & Global Design Tokens
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 📝 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

## 👤 Author

Developed with ❤️ by **[Abdullah Tahir](https://github.com/Abdullah-Tahir-SE)**.
