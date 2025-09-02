# Recipe Finder

A modern Angular 20 application for browsing, searching, and creating recipes with a clean, responsive design.

## Features

- **Browse Recipes**: View a paginated list of recipes with search and filtering
- **Search & Filter**: Search by name/description and filter by tags
- **Recipe Details**: View complete recipe information including ingredients and steps
- **Create Recipes**: Add new recipes with a comprehensive form
- **Persistent Storage**: Data persists across browser sessions using localStorage
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technology Stack

- **Angular 20** - Latest version with modern features
- **Angular Material** - Material Design components
- **TypeScript** - Type-safe development
- **Signals** - Modern state management
- **Reactive Forms** - Form handling and validation
- **SCSS** - Advanced styling with CSS preprocessor

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm (comes with Node.js)

### Installation

1. Navigate to the project directory:
   ```bash
   cd recipe-finder
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

1. Start the development server:
   ```bash
   ng serve
   ```

2. Open your browser and navigate to `http://localhost:4200`

3. The application will automatically load with sample recipes

## Project Structure

```
recipe-finder/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── recipe-list/          # Recipe list with search and pagination
│   │   │   ├── recipe-detail/        # Individual recipe view
│   │   │   └── recipe-create/        # Recipe creation form
│   │   ├── models/
│   │   │   └── recipe.model.ts       # Recipe interface definition
│   │   ├── services/
│   │   │   └── recipe.service.ts     # Data management and localStorage
│   │   ├── pipes/
│   │   │   └── highlight.pipe.ts     # Search term highlighting
│   │   ├── guards/
│   │   │   └── can-deactivate.guard.ts # Form protection
│   │   ├── resolvers/
│   │   │   └── recipe.resolver.ts    # Route data resolution
│   │   └── app.routes.ts             # Application routing
│   ├── styles.scss                   # Global styles and Material theming
│   └── main.ts                       # Application entry point
├── package.json                       # Dependencies and scripts
└── angular.json                       # Angular CLI configuration
```

## Key Features Implementation

### 1. Recipe Management
- **Model**: Comprehensive Recipe interface with all required fields
- **Service**: Centralized data management with localStorage persistence
- **Sample Data**: Pre-loaded recipes for immediate testing

### 2. Search & Filtering
- **Debounced Search**: 300ms delay for optimal performance
- **Tag Filtering**: Multi-select tag filtering
- **URL State**: Search parameters persist in URL for bookmarking

### 3. Pagination
- **Configurable Page Size**: 5, 10, 25, or 50 items per page
- **State Persistence**: Current page maintained in URL

### 4. Form Validation
- **Reactive Forms**: Modern Angular form handling
- **Custom Validators**: Tag count validation (max 5)
- **Dynamic Arrays**: Add/remove ingredients and steps
- **CanDeactivate Guard**: Warns about unsaved changes

### 5. Routing
- **Lazy Loading Ready**: Route structure supports future lazy loading
- **Route Resolver**: Pre-fetches recipe data for detail view
- **Guards**: Form protection on navigation

### 6. UI/UX
- **Material Design**: Consistent, accessible components
- **Responsive Layout**: Mobile-first design approach
- **Search Highlighting**: Matched terms highlighted in results
- **Loading States**: Proper loading indicators and error handling

## Usage

### Browsing Recipes
1. Navigate to the main page (`/recipes`)
2. Use the search box to find recipes by name or description
3. Select tags to filter recipes by category
4. Navigate through pages using the paginator

### Viewing Recipe Details
1. Click on any recipe card in the list
2. View complete recipe information
3. Use the back button to return to the list

### Creating New Recipes
1. Click "New Recipe" button
2. Fill out the comprehensive form:
   - Recipe name (required, min 3 characters)
   - Description (required)
   - Tags (optional, comma-separated, max 5)
   - Ingredients (at least 1 required)
   - Steps (at least 1 required)
3. Add/remove ingredients and steps as needed
4. Submit the form to create the recipe

## Data Persistence

- All recipes are stored in browser localStorage
- Data persists across browser sessions
- No backend required - fully client-side application
- Sample data automatically loaded on first visit

## Future Enhancements

- Recipe editing functionality
- Recipe categories and advanced filtering
- User authentication and personal recipe collections
- Recipe sharing and social features
- Image upload support
- Recipe rating and reviews
- Export/import functionality

## Development

### Code Quality
- Strict TypeScript configuration
- Angular best practices and conventions
- Modern Angular features (signals, standalone components)
- Responsive design principles

### Testing
- Component unit tests ready for implementation
- Service testing structure in place
- E2E testing setup available

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2020+ features
- CSS Grid and Flexbox support

## License

This project is open source and available under the MIT License.
