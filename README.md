# Dashboard Widgets

A modern, interactive dashboard application built with React, Redux, and drag-and-drop functionality for managing customizable widgets across different categories.

## Features

### Dashboard Management
- **Multi-Category Dashboards**: Organize widgets into different categories (CSPM, CWPP, Registry Scan, etc.)
- **Drag & Drop**: Reorder widgets within categories and move them between categories
- **Real-time Search**: Global search across all widgets
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### Widget Types
- **Donut Charts**: Visualize data with interactive pie charts (Cloud Accounts, Risk Assessment)
- **Progress Charts**: Display progress metrics with critical/high indicators
- **Text Widgets**: Custom text content with inline editing
- **Empty States**: Placeholder widgets for future content

### Custom Widget Creation
- **Custom Names**: Add your own widget names
- **Custom Content**: Create text widgets with personalized content
- **Template Library**: Choose from pre-built CSPM dashboard templates
- **Category Assignment**: Assign widgets to specific dashboard categories

###  State Management
- **Redux Toolkit**: Centralized state management for scalability
- **Redux DevTools**: Debug state changes in browser
- **Predictable Updates**: All state changes go through Redux actions
- **Time Travel Debugging**: Track and replay state changes

## Tech Stack

- **Frontend**: React 19, TypeScript
- **State Management**: Redux Toolkit, React-Redux
- **Styling**: Tailwind CSS
- **Drag & Drop**: @dnd-kit
- **Charts**: Recharts
- **Icons**: Lucide React
- **Build Tool**: Vite
- **UI Components**: Radix UI primitives

##  Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dashboard-widgets
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## Usage

### Adding Widgets
1. Click the **"+Add Widget"** button
2. Select a **category** (CSPM Dashboard, CWPP Dashboard, etc.)
3. **Create Custom Widget**:
   - Enter widget name
   - Add text content
   - Click "Add Custom Widget"
4. **Or choose templates**:
   - Browse pre-built templates
   - Select desired widgets
   - Click "Add Selected Widgets"

### Managing Widgets
- **Drag to Reorder**: Use the grip handle (⋮⋮) to drag widgets within categories
- **Move Between Categories**: Drag widgets to different category areas
- **Edit Widgets**: Click the edit icon to modify widget names and content
- **Remove Widgets**: Click the X icon to delete widgets
- **Search**: Use the global search bar to find specific widgets

### Available Widget Templates
- **Cloud Accounts**: Monitor cloud account status
- **Cloud Account Risk Assessment**: Assess risks across cloud accounts
- **Top 5 Namespace Specific Alerts**: View critical namespace alerts
- **Workload Alerts**: Monitor workload security alerts
- **Image Risk Assessment**: Security assessment of container images
- **Image Security Issues**: Track security issues in images

## Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── Widget.jsx         # Widget component with drag functionality
│   └── AddWidgetModal.jsx # Modal for creating/adding widgets
├── data/
│   └── dashboardData.js   # Initial data and widget templates
├── hooks/
│   └── use-mobile.tsx     # Mobile detection hook
├── lib/
│   └── utils.ts           # Utility functions
├── store/
│   ├── index.js           # Redux store configuration
│   ├── hooks.js           # Redux hooks
│   └── slices/
│       └── dashboardSlice.js # Dashboard state management
├── App.jsx                # Main application component
├── main.tsx              # Application entry point
└── index.css             # Global styles and Tailwind imports
```

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:css` - Run Stylelint

### Redux State Structure
```javascript
{
  dashboard: {
    categories: [...],        // Array of dashboard categories
    isModalOpen: boolean,     // Modal visibility state
    globalSearchQuery: string, // Global search term
    activeId: string | null   // Currently dragged widget ID
  }
}
```

### Key Redux Actions
- `openModal()` / `closeModal()` - Control modal visibility
- `addWidget(categoryId, widget)` - Add new widget
- `removeWidget(categoryId, widgetId)` - Remove widget
- `editWidget(categoryId, widgetId, updates)` - Edit widget
- `moveWidget(sourceCategoryId, targetCategoryId, widgetId)` - Move widget
- `setGlobalSearchQuery(query)` - Update search term

## Customization

### Adding New Widget Types
1. Update `Widget.jsx` to handle new widget type in `renderWidgetContent()`
2. Add new widget template in `dashboardData.js`
3. Update Redux slice if needed for new data structure

### Styling
- Uses Tailwind CSS for styling
- Custom CSS classes in `index.css`
- Responsive design with mobile-first approach
- Dark mode support via CSS variables

### Adding New Categories
1. Add category to `initialDashboardData.categories` in `dashboardData.js`
2. Category will automatically appear in the Add Widget modal

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Static Hosting
The built files in `dist/` can be deployed to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

### Environment Variables
- `NODE_ENV` - Set to 'production' for production builds
- Redux DevTools automatically disabled in production

##  Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

##  License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

##  Acknowledgments

- [React](https://reactjs.org/) - UI library
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [@dnd-kit](https://dndkit.com/) - Drag and drop
- [Recharts](https://recharts.org/) - Charts
- [Lucide React](https://lucide.dev/) - Icons
- [Radix UI](https://www.radix-ui.com/) - UI primitives

## Support

For support, email support@example.com or create an issue in the repository.

---

**Built with using React, Redux, and modern web technologies**