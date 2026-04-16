
# Tax Harvesting — KoinX

A responsive **Tax Loss Harvesting tool** built with **Next.js 14, TypeScript, and vanilla CSS**, designed to help users optimize their capital gains by selecting loss-making assets.

---

## 🚀 Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Open: [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (wraps app with context)
│   ├── page.tsx            # Entry point (renders main page)
│   └── globals.css         # Global styles (dark theme)

├── components/
│   ├── TaxHarvestingPage.tsx   # Main page composition
│   ├── CapitalGainsCard.tsx    # Pre/Post harvesting summary cards
│   ├── HoldingsTable.tsx       # Table with selectable holdings
│   └── DisclaimerBanner.tsx    # Expandable disclaimer section

├── context/
│   └── HarvestingContext.tsx   # Global state & business logic

├── lib/
│   └── mockApi.ts              # Simulated API calls (with delay)

├── types/
│   └── index.ts                # TypeScript interfaces
```

---

## ✨ Features

* **Real-time Tax Calculation**

  * Instantly updates capital gains when selecting/deselecting holdings

* **Pre vs Post Harvesting View**

  * Clearly compares gains before and after tax harvesting

* **Savings Indicator**

  * Displays tax savings only when optimization is beneficial

* **Interactive Holdings Table**

  * Select/unselect rows
  * Select-all functionality
  * Sorted by highest gain/loss

* **Pagination**

  * Shows 5 holdings by default
  * “View All” toggle for full list

* **Skeleton Loaders**

  * Smooth loading experience with simulated API delay

* **Responsive Design**

  * Optimized for both mobile and desktop

* **Dark Theme UI**

  * Clean and consistent design inspired by KoinX

---

## 🧠 How It Works

1. **Fetch Holdings**

   * Mock API simulates real portfolio data

2. **User Selection**

   * Users select loss-making assets to harvest

3. **Computation**

   * Context calculates:

     * Pre-harvesting gains
     * Post-harvesting gains
     * Net savings

4. **UI Updates**

   * All components react instantly via shared state

---

## ⚙️ Tech Stack

* **Framework:** Next.js 14 (App Router)
* **Language:** TypeScript
* **State Management:** React Context API
* **Styling:** Vanilla CSS
* **Data Layer:** Mock API (simulated latency)

---

## 📌 Assumptions

* Gains are displayed in **USD ($)**
* Asset prices are in **INR (₹)** (as per dataset)
* Mock API delay: **400–600ms**
* Holdings sorted by **absolute gain/loss (descending)**
* Duplicate assets handled using:

  ```
  coin + coinName
  ```

---

## 🧩 Future Improvements

* Real API integration
* Filtering (profit vs loss assets)
* Export report (PDF/CSV)
* User authentication & portfolio saving
* Graphical analytics (charts)

---

## 👨‍💻 Author

Developed as part of a frontend assignment.

---

## 📄 License

This project is for assessment purposes.
