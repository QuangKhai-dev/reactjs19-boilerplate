# CRM Boilerplate - React + TypeScript + Vite

A production-ready React boilerplate with TypeScript, Vite, Tailwind CSS, shadcn/ui, and comprehensive developer tooling. Built for rapid development with best practices and modern React patterns.

## ✨ Features

- **⚡ Vite** - Lightning-fast dev server and build tool
- **⚛️ React 18** - Latest React with improved performance
- **📘 TypeScript** - Full type safety across the codebase
- **🎨 Tailwind CSS 3** - Utility-first CSS framework
- **🧩 shadcn/ui** - High-quality, accessible component library built on Radix UI
- **🎯 Atomic Design** - Organized component structure (atoms/molecules/organisms/templates)
- **🎨 Custom Theme System** - CSS variables-based theming with dark mode support
- **📝 Form Management** - Formik + Yup for form handling and validation
- **🔄 State Management** - React Query (TanStack Query) for server state + Zustand for client state
- **🗺️ React Router** - Client-side routing
- **✅ Code Quality** - ESLint, Prettier, Husky, and lint-staged
- **🎭 Dark Mode** - Built-in dark mode support with CSS variables

## 🛠️ Tech Stack

### Core

- **Vite 6** - Next-generation frontend tooling
- **React 18.3** - UI library
- **TypeScript 5** - Type-safe JavaScript
- **React Router 7** - Declarative routing

### Styling & UI

- **Tailwind CSS 3.4** - Utility-first CSS
- **shadcn/ui** - Component library (Radix UI + Tailwind)
- **tailwindcss-animate** - Animation utilities
- **class-variance-authority** - Variant management for components
- **clsx** + **tailwind-merge** - Conditional class names

### Form & Validation

- **Formik 2.4** - Form state management
- **Yup 1.7** - Schema validation
- **react-hook-form 7.71** - Alternative form library
- **zod 4.3** - TypeScript-first schema validation
- **@hookform/resolvers** - Form validation resolvers

### Data Fetching & State

- **@tanstack/react-query 5.90** - Server state management
- **@tanstack/react-query-devtools** - React Query debugging
- **zustand 5.0** - Client state management (lightweight)
- **axios 1.13** - HTTP client with interceptors

### UI Components (Radix UI)

All Radix UI primitives are available through shadcn/ui components:

- Accordion, Alert Dialog, Avatar, Checkbox, Dialog, Dropdown Menu
- Form, Label, Popover, Progress, Radio Group, Select, Separator
- Slider, Switch, Tabs, Toast, Tooltip, and more

### Code Quality & Tooling

- **ESLint 9** - Linting with React, TypeScript, and custom rules
- **Prettier 3.7** - Code formatting
- **Husky 9.1** - Git hooks
- **lint-staged 16.2** - Run linters on staged files

### Utilities

- **lucide-react** - Icon library
- **sonner** - Toast notifications
- **input-otp** - OTP input component
- **date-fns** - Date utilities
- **recharts** - Charting library

## 📦 Installation

### Prerequisites

- **Node.js** >= 20
- **npm** (comes with Node.js)

### Setup

```bash
# Navigate to project directory
cd crm-boilerplate

# Install dependencies
npm install

# Create .env file (optional)
cp .env.example .env

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

## 🚀 Quick Start

### Development

```bash
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

### Code Quality Checks

```bash
# Run all checks (lint + type-check + format check)
npm run check

# Run checks and build (pre-push validation)
npm run check:build
```

## 📁 Project Structure

```
crm-boilerplate/
├── public/                      # Static assets
│   └── vite.svg                 # Vite logo
│
├── src/
│   ├── components/              # Component library (Atomic Design)
│   │   ├── atoms/              # Basic components (Button, Input, etc.)
│   │   ├── molecules/          # Composite components
│   │   ├── organisms/          # Complex components
│   │   └── templates/          # Layout templates
│   │
│   ├── lib/                    # Utility functions & shared logic
│   │   ├── utils.ts            # cn() helper (clsx + tailwind-merge)
│   │   └── validation.ts       # Yup schemas for validation
│   │
│   ├── hooks/                  # Custom React hooks
│   │   └── index.ts
│   │
│   ├── pages/                  # Page components
│   │   └── HomePage.tsx        # Home page example
│   │
│   ├── providers/              # React context providers
│   │   └── ReactQueryProvider.tsx  # React Query setup
│   │
│   ├── services/               # API services
│   │   └── api.ts              # Axios instance with interceptors
│   │
│   ├── styles/                 # Global styles
│   │   └── globals.css         # Tailwind directives + CSS variables
│   │
│   ├── App.tsx                 # Root component with routing
│   ├── main.tsx                # Application entry point
│   └── vite-env.d.ts           # TypeScript declarations for Vite
│
├── scripts/                     # Build & utility scripts
│   ├── add-component.js        # Helper to add shadcn components
│   └── add-all-components.js   # Install all shadcn components
│
├── .husky/                     # Git hooks (created after npm install)
│
├── components.json             # shadcn/ui configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── postcss.config.mjs          # PostCSS configuration
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript configuration
├── eslint.config.mjs           # ESLint configuration
├── .lintstagedrc.js            # lint-staged configuration
├── .prettierrc                 # Prettier configuration
├── .gitignore                  # Git ignore rules
├── index.html                  # HTML entry point
└── package.json                # Dependencies & scripts
```

### Component Organization (Atomic Design)

When adding new components:

- **Atoms** (`src/components/atoms/`) - Smallest, reusable components
  - Button, Input, Label, Badge, etc.
- **Molecules** (`src/components/molecules/`) - Groups of atoms functioning together
  - FormField, SearchBox, Card, etc.
- **Organisms** (`src/components/organisms/`) - Complex UI components
  - Header, Footer, DataTable, Form, etc.
- **Templates** (`src/components/templates/`) - Page-level layouts
  - AuthLayout, DashboardLayout, etc.

## 🎨 Theme & Colors

The boilerplate includes a comprehensive color system using CSS variables. All colors are defined in `src/styles/globals.css` and mapped to Tailwind utilities in `tailwind.config.ts`.

### Available Color Tokens

- **Primary** - Brand color (`#1E88E5` - Sport blue)
- **Secondary** - Secondary actions
- **Accent** - CTA/Action color (`#FF9800` - Energy orange)
- **Destructive** - Error/Delete actions (`#D32F2F`)
- **Success** - Success states (`#2E7D32`)
- **Warning** - Warning states (`#F9A825`)
- **Muted** - Muted backgrounds/text
- **Card** - Card backgrounds
- **Popover** - Popover backgrounds
- **Background** - Page background
- **Foreground** - Primary text color
- **Border** - Border color
- **Input** - Input border color
- **Ring** - Focus ring color

### Using Colors in Components

All shadcn/ui components automatically use these color tokens:

```tsx
// Primary color
<Button variant="default">Primary Button</Button>

// Destructive color
<Button variant="destructive">Delete</Button>

// Success color
<div className="bg-success text-success-foreground">Success message</div>

// Warning color
<div className="bg-warning text-warning-foreground">Warning message</div>
```

### Customizing Colors

Edit `src/styles/globals.css` to customize the color palette:

```css
:root {
  --primary: 207 77% 51%; /* HSL values without hsl() wrapper */
  --primary-foreground: 0 0% 100%;
  /* ... */
}
```

All components will automatically use the updated colors.

## 🧩 Adding shadcn/ui Components

This boilerplate uses **shadcn/ui** with a custom directory structure. Use the provided script to add components:

```bash
npm run add:component <component-name>
```

For example:

```bash
npm run add:component button
npm run add:component input
npm run add:component card
```

The script will:

1. Install the component using `shadcn add`
2. Organize it into `src/components/atoms/<component-name>/`
3. Update imports automatically

### Adding All Components at Once

```bash
npm run add:all-components
```

This will install all 50+ shadcn/ui components.

### Available shadcn/ui Components

Visit [shadcn/ui documentation](https://ui.shadcn.com/docs/components) for the full list. Popular components include:

- `button`, `input`, `label`, `textarea`
- `card`, `dialog`, `dropdown-menu`, `popover`
- `table`, `form`, `select`, `checkbox`, `radio-group`
- `toast`, `alert-dialog`, `accordion`, `tabs`
- And many more...

## 📝 Scripts

### Development

```bash
npm run dev              # Start development server (port 3000)
```

### Build

```bash
npm run build            # Build for production
npm run preview          # Preview production build
```

### Code Quality

```bash
npm run lint             # Lint all files
npm run lint:fix         # Lint and auto-fix issues
npm run format           # Format all files with Prettier
npm run format:check     # Check formatting without fixing
npm run type-check       # TypeScript type checking
npm run check            # Run lint + type-check + format:check
npm run check:build      # Run check + build (pre-push validation)
```

### Component Management

```bash
npm run add:component <name>      # Add single shadcn/ui component
npm run add:all-components        # Add all shadcn/ui components
```

## 🔄 Development Workflow

### Git Hooks

The project uses **Husky** for Git hooks (initialized after `npm install`):

#### Pre-commit Hook

- Automatically formats staged files with Prettier
- Lints and fixes staged files with ESLint
- Ensures all commits are properly formatted

#### Pre-push Hook

- Runs full validation: `lint` + `type-check` + `format:check` + `build`
- Prevents pushing code with errors
- Ensures build succeeds before pushing

### Recommended Workflow

1. **Create a feature branch**

   ```bash
   git checkout -b feat/your-feature
   ```

2. **Develop your feature**

   ```bash
   npm run dev  # Start dev server
   ```

3. **Before committing, check your code**

   ```bash
   npm run lint
   npm run type-check
   npm run format
   ```

4. **Commit your changes**

   ```bash
   git add .
   git commit -m "feat: add new feature"
   # Pre-commit hook will auto-format/lint
   ```

5. **Push to remote**

   ```bash
   git push origin feat/your-feature
   # Pre-push hook will validate everything
   ```

6. **Create Pull Request**
   - Push will be blocked if checks fail
   - Fix any issues and try again

## 🔧 Configuration Files

### Vite (`vite.config.ts`)

Configured with:

- React plugin with Fast Refresh
- Path aliases (`@/*` -> `./src/*`)
- SVGR for importing SVGs as React components
- Optimized bundle splitting

### TypeScript (`tsconfig.json`)

Strict TypeScript configuration with path aliases:

- `@/*` maps to `./src/*`
- Strict mode enabled

### Tailwind (`tailwind.config.ts`)

- Custom color system via CSS variables
- Dark mode support (`class` strategy)
- Container configuration
- Custom animations (accordion, etc.)

### ESLint (`eslint.config.mjs`)

Configured with:

- React and React Hooks rules
- TypeScript rules
- Prettier integration
- Import ordering rules

### Prettier (`.prettierrc`)

Standard formatting rules for consistent code style.

## 📚 Key Concepts

### React Query Setup

React Query is configured in `src/providers/ReactQueryProvider.tsx`:

```tsx
import { useQuery } from "@tanstack/react-query";

function MyComponent() {
  const { data, isLoading } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  // ...
}
```

React Query DevTools are available in development mode.

### API Service

Axios is configured in `src/services/api.ts` with:

- Base URL from environment variables
- Request/Response interceptors
- Performance logging in dev mode
- Error handling
- Authentication token injection (commented, ready to use)

```tsx
import api from "@/services/api";

// GET request
const response = await api.get("/users");

// POST request
const response = await api.post("/login", { email, password });
```

### Form Handling

Two options are available:

#### Option 1: Formik + Yup (Recommended)

```tsx
import { useFormik } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  email: Yup.string().email().required(),
  password: Yup.string().min(8).required(),
});

function MyForm() {
  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema,
    onSubmit: (values) => {
      /* ... */
    },
  });

  // ...
}
```

#### Option 2: React Hook Form + Zod

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

function MyForm() {
  const form = useForm({
    resolver: zodResolver(schema),
  });

  // ...
}
```

### Routing

React Router is configured in `src/App.tsx`:

```tsx
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/users/:id" element={<UserPage />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### Path Aliases

TypeScript paths are configured in `tsconfig.json` and `vite.config.ts`:

```tsx
import { Button } from "@/components/atoms/button";
import { cn } from "@/lib/utils";
import { useCustomHook } from "@/hooks/use-custom-hook";
import api from "@/services/api";
```

## 🌍 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:8000/api
VITE_API_TIMEOUT=60000
```

Access in your code:

```tsx
const apiUrl = import.meta.env.VITE_API_URL;
const isDev = import.meta.env.DEV;
const isProd = import.meta.env.PROD;
```

**Note:** All environment variables must be prefixed with `VITE_` to be exposed to your client-side code.

## 🤝 Contributing

This is a boilerplate template. When using it for your project:

1. Update `package.json` with your project name
2. Update metadata in `index.html`
3. Customize colors in `src/styles/globals.css`
4. Add your components following Atomic Design principles
5. Configure environment variables as needed
6. Remove or modify example pages

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Vite](https://vitejs.dev/) - Next-generation frontend tooling
- [React](https://react.dev/) - The library for web and native interfaces
- [shadcn/ui](https://ui.shadcn.com/) - Beautifully designed components
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible components
- [React Query](https://tanstack.com/query) - Powerful data synchronization

---

Built with ❤️ using Vite, React 18, and TypeScript
