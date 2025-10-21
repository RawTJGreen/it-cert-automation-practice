# Expense Tracker

A modern, professional expense tracking web application built with Next.js 14. Track, manage, and analyze your personal finances with ease.

![Expense Tracker](https://img.shields.io/badge/Next.js-15.5.6-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8)

## Features

### Core Functionality
- **Add Expenses**: Create expenses with date, amount, category, and description
- **Edit & Delete**: Modify or remove existing expenses
- **Data Persistence**: All data stored in browser's localStorage
- **Form Validation**: Input validation ensures data quality
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Analytics & Insights
- **Dashboard Summary**: View total spending, monthly spending, and top category
- **Category Breakdown**: Visual bar chart showing spending by category
- **Real-time Calculations**: Automatic updates as you add/edit expenses

### Filtering & Search
- **Search**: Find expenses by description, category, or amount
- **Category Filter**: Filter by specific expense categories
- **Date Range**: Filter expenses within a date range

### Export
- **CSV Export**: Download expenses as CSV for external analysis

### Categories
- Food
- Transportation
- Entertainment
- Shopping
- Bills
- Other

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **Data Storage**: localStorage (browser-based)
- **Build Tool**: Turbopack

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd expense-tracker
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

Build the application for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Usage Guide

### Adding an Expense

1. Click the **"Add Expense"** button in the header
2. Fill in the form:
   - **Date**: Select the expense date (defaults to today)
   - **Amount**: Enter the amount in USD
   - **Category**: Choose from 6 categories
   - **Description**: Provide a brief description (max 200 characters)
3. Click **"Add Expense"** to save

### Editing an Expense

1. Find the expense in the list
2. Click the **"Edit"** button
3. Modify the fields as needed
4. Click **"Update Expense"** to save changes

### Deleting an Expense

1. Find the expense in the list
2. Click the **"Delete"** button
3. Confirm the deletion in the popup dialog

### Filtering Expenses

Use the filters section to narrow down your expenses:

- **Search**: Type keywords to search descriptions, categories, or amounts
- **Category**: Select a specific category or "All"
- **Start Date**: Set the beginning of the date range
- **End Date**: Set the end of the date range

### Exporting Data

1. Click the **"Export CSV"** button in the header
2. Your browser will download a CSV file with all expenses (or filtered expenses if filters are active)
3. Open with Excel, Google Sheets, or any spreadsheet application

## Project Structure

```
expense-tracker/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx             # Main application page
│   └── globals.css          # Global styles
├── components/
│   ├── ui/
│   │   ├── Button.tsx       # Reusable button component
│   │   ├── Input.tsx        # Form input component
│   │   ├── Select.tsx       # Dropdown select component
│   │   ├── Card.tsx         # Card container component
│   │   └── Modal.tsx        # Modal dialog component
│   └── expenses/
│       ├── ExpenseForm.tsx  # Add/edit expense form
│       ├── ExpenseList.tsx  # Expense list display
│       ├── ExpenseFilters.tsx # Filter controls
│       ├── SummaryCards.tsx # Dashboard summary cards
│       └── CategoryChart.tsx # Category breakdown chart
├── types/
│   └── index.ts             # TypeScript type definitions
├── utils/
│   ├── storage.ts           # localStorage operations
│   ├── formatting.ts        # Date and currency formatting
│   ├── calculations.ts      # Summary and filter logic
│   └── export.ts            # CSV export functionality
└── package.json
```

## Key Components

### ExpenseForm
Handles expense creation and editing with built-in validation. Validates:
- Date is provided and not in the future
- Amount is greater than 0
- Description is not empty

### ExpenseList
Displays expenses in a clean, organized list with edit and delete actions. Shows:
- Formatted date and amount
- Category badge with color coding
- Action buttons for each expense

### SummaryCards
Dashboard showing three key metrics:
- **Total Spending**: Lifetime total of all expenses
- **This Month**: Current month's expenses
- **Top Category**: Category with highest spending

### CategoryChart
Visual representation of spending by category using horizontal bar charts with:
- Category name and amount
- Percentage of total spending
- Color-coded bars

### ExpenseFilters
Advanced filtering controls for:
- Text search across all fields
- Category selection
- Date range filtering

## Data Storage

The application uses browser localStorage for data persistence:
- Data is stored locally in your browser
- No server or database required
- Data persists across browser sessions
- Clearing browser data will delete expenses

**Storage Key**: `expense_tracker_data`

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

### Code Quality

The project includes:
- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for consistent styling
- Component-based architecture for maintainability

## Future Enhancements

Potential features for future development:
- Multiple currency support
- Recurring expenses
- Budget goals and alerts
- Income tracking
- Advanced charts and visualizations
- Multi-user support with authentication
- Cloud sync across devices
- Receipt photo uploads
- Reports and insights

## Contributing

This is a demo application. Feel free to fork and customize for your needs.

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please refer to the Next.js documentation:
- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Acknowledgments

Built with:
- [Next.js](https://nextjs.org)
- [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
