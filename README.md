# CRM Boilerplate - React + TypeScript + Vite

> 🚀 Production-ready React boilerplate được xây dựng với TypeScript, Vite, Tailwind CSS, shadcn/ui và đầy đủ công cụ phát triển hiện đại. Được thiết kế để khởi động dự án nhanh chóng với best practices và các patterns React tiên tiến.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)

---

## 📑 Mục Lục

- [✨ Tính Năng](#-tính-năng)
- [🛠️ Tech Stack](#️-tech-stack)
- [📦 Cài Đặt](#-cài-đặt)
- [🚀 Quick Start](#-quick-start)
- [📁 Cấu Trúc Dự Án](#-cấu-trúc-dự-án)
- [🎨 Theme & Colors](#-theme--colors)
- [🧩 Thêm Components](#-thêm-components)
- [📝 Scripts Có Sẵn](#-scripts-có-sẵn)
- [🔄 Development Workflow](#-development-workflow)
- [💾 State Management](#-state-management)
- [🌐 API Service](#-api-service)
- [📝 Form Handling](#-form-handling)
- [🗺️ Routing](#️-routing)
- [🌍 Environment Variables](#-environment-variables)
- [🔧 Configuration Files](#-configuration-files)
- [📚 Ví Dụ Sử Dụng](#-ví-dụ-sử-dụng)

---

## ✨ Tính Năng

### Core Features

- ⚡ **Vite 6** - Dev server siêu nhanh với HMR (Hot Module Replacement)
- ⚛️ **React 18.3** - Phiên bản React mới nhất với concurrent features
- 📘 **TypeScript 5** - Type safety toàn bộ codebase
- 🎨 **Tailwind CSS 3.4** - Utility-first CSS framework
- 🧩 **shadcn/ui (50+ components)** - Component library chất lượng cao, accessible, được xây dựng trên Radix UI

### Architecture & Patterns

- 🎯 **Atomic Design** - Cấu trúc components có tổ chức (atoms/molecules/organisms/templates)
- 🏗️ **React Router DOM v7** - Client-side routing với protected routes
- 💾 **Zustand** - State management nhẹ, đơn giản cho client state
- 🔄 **React Query v5** - Server state management mạnh mẽ với caching & synchronization
- 🌐 **Axios** - HTTP client với interceptors cho API calls

### Form & Validation

- 📝 **Formik + Yup** - Form state management & validation (recommended)
- 📋 **React Hook Form** - Alternative form library (performance-focused)
- ✅ **Pre-built validation schemas** - Email, password, phone number validators

### UI & Theming

- 🎨 **CSS Variables Theming** - Custom theme system với dark mode support
- 🌙 **Dark Mode** - Built-in dark mode với `next-themes`
- 🎭 **Custom Color System** - Primary, Secondary, Accent, Success, Warning colors
- 📱 **Responsive Design** - Mobile-first approach

### Code Quality

- ✅ **ESLint 9** - Linting với React, TypeScript, và custom rules
- 💅 **Prettier 3.7** - Code formatting tự động
- 🪝 **Husky 9.1** - Git hooks (pre-commit & pre-push)
- 🎯 **lint-staged 16.2** - Chỉ lint/format files đã staged
- 🔍 **TypeScript Strict Mode** - Maximum type safety

---

## 🛠️ Tech Stack

### Core Dependencies

| Package                  | Version | Purpose                            |
| ------------------------ | ------- | ---------------------------------- |
| React                    | 18.3    | UI library                         |
| TypeScript               | 5       | Type-safe JavaScript               |
| Vite                     | 6       | Build tool & dev server            |
| React Router DOM         | 7       | Client-side routing                |
| Tailwind CSS             | 3.4     | Utility-first CSS framework        |
| shadcn/ui                | Latest  | Component library (50+ components) |
| Radix UI                 | Latest  | Unstyled, accessible UI primitives |
| Zustand                  | 5.0     | Client state management            |
| @tanstack/react-query    | 5.90    | Server state & data fetching       |
| Axios                    | 1.13    | HTTP client                        |
| Formik                   | 2.4     | Form state management              |
| Yup                      | 1.7     | Schema validation                  |
| React Hook Form          | 7.71    | Alternative form library           |
| @hookform/resolvers      | 5.2     | Form validation resolvers          |
| next-themes              | 0.4     | Dark mode support                  |
| lucide-react             | Latest  | Icon library (1000+ icons)         |
| sonner                   | Latest  | Toast notifications                |
| date-fns                 | Latest  | Date utilities                     |
| recharts                 | Latest  | Charting library                   |
| clsx + tailwind-merge    | Latest  | Conditional classNames             |
| class-variance-authority | Latest  | Component variant management       |

### Dev Dependencies

| Package              | Version | Purpose                             |
| -------------------- | ------- | ----------------------------------- |
| ESLint               | 9       | Code linting                        |
| Prettier             | 3.7     | Code formatting                     |
| Husky                | 9.1     | Git hooks                           |
| lint-staged          | 16.2    | Run linters on staged files         |
| @vitejs/plugin-react | Latest  | Vite React plugin with Fast Refresh |

---

## 📦 Cài Đặt

### Yêu Cầu Hệ Thống

- **Node.js** >= 20.x
- **npm** >= 10.x (hoặc yarn/pnpm)

### Các Bước Cài Đặt

```bash
# 1. Clone hoặc download project
cd crm-boilerplate

# 2. Cài đặt dependencies
npm install

# 3. Tạo file .env (tùy chọn)
cp .env.example .env

# 4. Chạy development server
npm run dev
```

Ứng dụng sẽ chạy tại: **http://localhost:5173**

---

## 🚀 Quick Start

### Development Mode

```bash
npm run dev
```

Mở trình duyệt và truy cập `http://localhost:5173`

### Build Production

```bash
# Build ứng dụng
npm run build

# Preview production build
npm run preview
```

### Code Quality Checks

```bash
# Chạy tất cả checks (lint + type-check + format-check)
npm run check

# Chạy check + build (giống pre-push hook)
npm run check:build
```

---

## 📁 Cấu Trúc Dự Án

```
crm-boilerplate/
│
├── 📂 public/                      # Static assets
│   └── vite.svg
│
├── 📂 src/
│   │
│   ├── 📂 components/              # Components (Atomic Design)
│   │   ├── atoms/                 # 50+ shadcn/ui components
│   │   │   ├── accordion/
│   │   │   ├── alert/
│   │   │   ├── button/
│   │   │   ├── card/
│   │   │   ├── dialog/
│   │   │   ├── form/
│   │   │   ├── input/
│   │   │   ├── select/
│   │   │   ├── table/
│   │   │   └── ... (46 more components)
│   │   ├── molecules/             # Composite components
│   │   ├── organisms/             # Complex UI sections
│   │   └── templates/             # Page layouts
│   │
│   ├── 📂 hooks/                   # Custom React hooks
│   │   ├── index.ts
│   │   └── use-toast.ts           # Toast notifications hook
│   │
│   ├── 📂 lib/                     # Utilities & shared logic
│   │   ├── utils.ts               # cn() helper (clsx + tailwind-merge)
│   │   └── validation.ts          # Yup validation schemas
│   │
│   ├── 📂 pages/                   # Page components
│   │   ├── HomePage.tsx           # Landing page
│   │   └── NotFoundPage.tsx       # 404 page
│   │
│   ├── 📂 providers/               # React Context providers
│   │   └── ReactQueryProvider.tsx # React Query configuration
│   │
│   ├── 📂 queries/                 # React Query hooks
│   │   └── index.ts
│   │
│   ├── 📂 routes/                  # Routing configuration
│   │   ├── index.tsx              # Route definitions
│   │   ├── ProtectedRoute.tsx     # Auth guard component
│   │   └── routePaths.ts          # Route constants
│   │
│   ├── 📂 services/                # API services
│   │   └── api.ts                 # Axios instance with interceptors
│   │
│   ├── 📂 store/                   # Zustand stores
│   │   ├── index.ts               # Store exports
│   │   ├── authStore.ts           # Authentication state
│   │   └── uiStore.ts             # UI state (modals, sidebar, etc.)
│   │
│   ├── 📂 styles/                  # Global styles
│   │   └── globals.css            # Tailwind directives + CSS variables
│   │
│   ├── 📂 utils/                   # Helper functions
│   │   └── index.ts
│   │
│   ├── App.tsx                    # Root component with Router
│   ├── main.tsx                   # Application entry point
│   └── vite-env.d.ts              # Vite type declarations
│
├── 📂 scripts/                     # Build & utility scripts
│   ├── add-component.cjs          # Add single shadcn component
│   └── add-all-components.cjs     # Add all shadcn components
│
├── 📂 .husky/                      # Git hooks
│   ├── pre-commit                 # Lint & format staged files
│   └── pre-push                   # Full validation before push
│
├── 📄 components.json              # shadcn/ui configuration
├── 📄 tailwind.config.ts           # Tailwind CSS config
├── 📄 vite.config.ts               # Vite config
├── 📄 tsconfig.json                # TypeScript config
├── 📄 eslint.config.mjs            # ESLint config (Flat Config)
├── 📄 .lintstagedrc.cjs            # lint-staged config
├── 📄 .prettierrc                  # Prettier config
├── 📄 .prettierignore              # Prettier ignore patterns
├── 📄 .gitignore                   # Git ignore rules
├── 📄 .env.example                 # Environment variables template
├── 📄 index.html                   # HTML entry point
├── 📄 package.json                 # Dependencies & scripts
└── 📄 README.md                    # This file

```

### Atomic Design Structure

Khi tạo components mới, tuân theo cấu trúc Atomic Design:

| Level         | Location                    | Description                               | Examples                           |
| ------------- | --------------------------- | ----------------------------------------- | ---------------------------------- |
| **Atoms**     | `src/components/atoms/`     | Components cơ bản, không thể chia nhỏ hơn | Button, Input, Label, Badge        |
| **Molecules** | `src/components/molecules/` | Nhóm atoms hoạt động cùng nhau            | FormField, SearchBox, Card Header  |
| **Organisms** | `src/components/organisms/` | UI sections phức tạp                      | Header, Footer, DataTable, Sidebar |
| **Templates** | `src/components/templates/` | Page layouts                              | AuthLayout, DashboardLayout        |

---

## 🎨 Theme & Colors

Boilerplate sử dụng **CSS Variables** cho theming, cho phép dễ dàng customize và hỗ trợ dark mode.

### Color System

Tất cả colors được định nghĩa trong `src/styles/globals.css`:

```css
:root {
  /* Primary - Brand Color (Sport Blue) */
  --primary: 207 77% 51%;
  --primary-foreground: 0 0% 100%;

  /* Accent - CTA/Action Color (Energy Orange) */
  --accent: 34 100% 50%;
  --accent-foreground: 0 0% 100%;

  /* Success - Green */
  --success: 122 39% 49%;
  --success-foreground: 0 0% 100%;

  /* Warning - Yellow */
  --warning: 45 100% 51%;
  --warning-foreground: 0 0% 0%;

  /* Destructive - Red */
  --destructive: 0 72% 51%;
  --destructive-foreground: 0 0% 100%;

  /* ... more colors */
}
```

### Sử Dụng Colors

```tsx
// Trong Tailwind classes
<div className="bg-primary text-primary-foreground">Primary Color</div>
<div className="bg-success text-success-foreground">Success Message</div>
<div className="bg-warning text-warning-foreground">Warning Alert</div>
<div className="bg-destructive text-destructive-foreground">Error</div>

// Trong shadcn/ui components
<Button variant="default">Primary Button</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Outline</Button>
```

### Dark Mode

Dark mode được tự động hỗ trợ thông qua `next-themes`. Customize dark mode colors trong `globals.css`:

```css
.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --primary: 217.2 91.2% 59.8%;
  /* ... */
}
```

### Customize Theme

Để thay đổi theme, edit `src/styles/globals.css`:

1. Chọn màu trong HSL format (Hue, Saturation, Lightness)
2. Không dùng `hsl()` wrapper, chỉ cần giá trị: `207 77% 51%`
3. Tất cả components tự động update theo màu mới

**Tool:** Sử dụng [Realtime Colors](https://realtimecolors.com/) để tạo color palette

---

## 🧩 Thêm Components

Boilerplate đã bao gồm **50+ shadcn/ui components**. Nếu cần thêm components khác:

### Thêm 1 Component

```bash
npm run add:component <component-name>
```

**Ví dụ:**

```bash
npm run add:component button
npm run add:component input
npm run add:component data-table
```

Script sẽ tự động:

- ✅ Install component từ shadcn/ui
- ✅ Tổ chức vào `src/components/atoms/<component-name>/`
- ✅ Update imports

### Thêm Tất Cả Components

```bash
npm run add:all-components
```

**Lưu ý:** Boilerplate này đã cài sẵn tất cả components, không cần chạy lại lệnh này.

### Danh Sách Components Có Sẵn

<details>
<summary><strong>Xem 50+ components đã cài</strong></summary>

- ✅ accordion
- ✅ alert
- ✅ alert-dialog
- ✅ aspect-ratio
- ✅ avatar
- ✅ badge
- ✅ breadcrumb
- ✅ button
- ✅ calendar
- ✅ card
- ✅ carousel
- ✅ chart
- ✅ checkbox
- ✅ collapsible
- ✅ command
- ✅ context-menu
- ✅ dialog
- ✅ drawer
- ✅ dropdown-menu
- ✅ empty _(custom)_
- ✅ field _(custom)_
- ✅ form
- ✅ hover-card
- ✅ input
- ✅ input-otp
- ✅ kbd _(custom)_
- ✅ label
- ✅ menubar
- ✅ navigation-menu
- ✅ pagination
- ✅ popover
- ✅ progress
- ✅ radio-group
- ✅ resizable
- ✅ scroll-area
- ✅ select
- ✅ separator
- ✅ sheet
- ✅ skeleton
- ✅ slider
- ✅ sonner
- ✅ switch
- ✅ table
- ✅ tabs
- ✅ textarea
- ✅ toast
- ✅ toaster
- ✅ toggle
- ✅ toggle-group
- ✅ tooltip

</details>

Xem docs: [shadcn/ui Components](https://ui.shadcn.com/docs/components)

---

## 📝 Scripts Có Sẵn

### Development

```bash
npm run dev              # Chạy dev server (http://localhost:5173)
```

### Build & Preview

```bash
npm run build            # Build production (output: dist/)
npm run preview          # Preview production build
```

### Code Quality

```bash
# Linting
npm run lint             # Lint tất cả files
npm run lint:fix         # Lint và auto-fix

# Formatting
npm run format           # Format tất cả files với Prettier
npm run format:check     # Check format mà không fix

# Type Checking
npm run type-check       # TypeScript type checking

# All Checks
npm run check            # Chạy: lint + type-check + format:check
npm run check:build      # Chạy: check + build (giống pre-push hook)
```

### Component Management

```bash
npm run add:component <name>      # Thêm 1 shadcn/ui component
npm run add:all-components        # Thêm tất cả shadcn/ui components
```

### Git Hooks (Husky)

```bash
npm run prepare          # Setup Husky hooks (tự động chạy sau npm install)
```

---

## 🔄 Development Workflow

### Git Hooks

Project sử dụng **Husky** để quản lý Git hooks:

#### 📌 Pre-commit Hook

Tự động chạy khi `git commit`:

```bash
npx lint-staged
```

- ✅ Format staged files với **Prettier**
- ✅ Lint staged files với **ESLint** và auto-fix
- ❌ Block commit nếu có lỗi không thể fix được

#### 📌 Pre-push Hook

Tự động chạy khi `git push`:

```bash
npm run check:build
```

- ✅ Lint toàn bộ codebase
- ✅ TypeScript type checking
- ✅ Prettier format checking
- ✅ Build production
- ❌ Block push nếu bất kỳ check nào fail

### Recommended Workflow

**1. Tạo feature branch**

```bash
git checkout -b feat/your-feature-name
```

**2. Code feature của bạn**

```bash
npm run dev
# Code, save, auto-reload...
```

**3. Kiểm tra code quality (optional - hooks sẽ tự động làm)**

```bash
npm run lint          # Check linting
npm run type-check    # Check TypeScript
npm run format        # Format code
```

**4. Commit changes**

```bash
git add .
git commit -m "feat: add new feature"
# ✅ Pre-commit hook tự động format & lint
```

**5. Push lên remote**

```bash
git push origin feat/your-feature-name
# ✅ Pre-push hook tự động validate & build
# ❌ Push bị block nếu có lỗi → Fix và thử lại
```

**6. Tạo Pull Request**

---

## 💾 State Management

Boilerplate sử dụng 2 libraries cho state management:

### 1. Zustand - Client State

**Location:** `src/store/`

Dùng cho local UI state (không lưu trên server):

**Ví dụ: Auth Store**

```typescript
// src/store/authStore.ts
import { create } from "zustand";

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
```

**Sử dụng:**

```tsx
import { useAuthStore } from "@/store/authStore";

function Header() {
  const { user, isAuthenticated, logout } = useAuthStore();

  return (
    <div>
      {isAuthenticated ? (
        <>
          <span>Welcome, {user?.name}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </div>
  );
}
```

**Store có sẵn:**

- `authStore.ts` - Authentication state
- `uiStore.ts` - UI state (sidebar, modals, notifications)

### 2. React Query - Server State

**Location:** `src/providers/ReactQueryProvider.tsx`

Dùng cho data fetching, caching, synchronization với server:

```tsx
import { useQuery, useMutation } from "@tanstack/react-query";
import api from "@/services/api";

function UserList() {
  // GET request - auto caching, refetching, deduplication
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: () => api.get("/users").then((res) => res.data),
  });

  // POST/PUT/DELETE request
  const mutation = useMutation({
    mutationFn: (newUser) => api.post("/users", newUser),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {data?.map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}
```

**React Query DevTools** tự động enabled trong dev mode.

---

## 🌐 API Service

**Location:** `src/services/api.ts`

Axios instance đã được config sẵn với:

- ✅ Base URL từ environment variables
- ✅ Request/Response interceptors
- ✅ Error handling theo status code
- ✅ FormData handling
- ✅ Ready-to-use auth token injection (commented)

### Sử Dụng

```typescript
import api from "@/services/api";

// GET request
const getUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

// POST request
const createUser = async (userData) => {
  const response = await api.post("/users", userData);
  return response.data;
};

// PUT request
const updateUser = async (id, userData) => {
  const response = await api.put(`/users/${id}`, userData);
  return response.data;
};

// DELETE request
const deleteUser = async (id) => {
  await api.delete(`/users/${id}`);
};

// Upload file (FormData)
const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/upload", formData);
  // Header 'Content-Type: multipart/form-data' tự động set
  return response.data;
};
```

### Error Handling

```typescript
import api from "@/services/api";

try {
  const response = await api.get("/users");
} catch (error) {
  // Error được xử lý trong interceptor:
  // - 401: Unauthorized (redirect to login)
  // - 403: Forbidden
  // - 404: Not Found
  // - 500: Internal Server Error
  // - Network errors

  console.error("API Error:", error.message);
}
```

### Thêm Auth Token

Uncomment code trong `src/services/api.ts`:

```typescript
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Uncomment để thêm token vào header
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);
```

---

## 📝 Form Handling

Boilerplate hỗ trợ 2 form libraries:

### Option 1: Formik + Yup (Recommended)

**Best for:** Complex forms với nhiều fields và validation rules

```tsx
import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/components/atoms/button";
import { Input } from "@/components/atoms/input";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});

function LoginForm() {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      console.log("Form data:", values);
      // Call API here
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <div>
        <Input
          name="email"
          type="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.email && formik.errors.email && (
          <span className="text-destructive">{formik.errors.email}</span>
        )}
      </div>

      <div>
        <Input
          name="password"
          type="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password && formik.errors.password && (
          <span className="text-destructive">{formik.errors.password}</span>
        )}
      </div>

      <Button type="submit" disabled={formik.isSubmitting}>
        {formik.isSubmitting ? "Loading..." : "Login"}
      </Button>
    </form>
  );
}
```

**Validation schemas có sẵn** trong `src/lib/validation.ts`:

- `emailSchema` - Email validation
- `passwordSchema` - Strong password validation (8+ chars, uppercase, number, special char)
- `phoneNumberSchema` - Phone number validation

### Option 2: React Hook Form + shadcn/ui Form

**Best for:** Performance-critical forms, integrated với shadcn/ui

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/atoms/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/atoms/form";
import { Input } from "@/components/atoms/input";

const formSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

function LoginForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    console.log(values);
    // Call API here
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Loading..." : "Login"}
        </Button>
      </form>
    </Form>
  );
}
```

---

## 🗺️ Routing

**Location:** `src/routes/index.tsx`

Sử dụng **React Router DOM v7** với centralized routing config.

### Cấu Trúc Routes

```tsx
// src/routes/index.tsx
import { RouteObject } from "react-router-dom";
import HomePage from "@/pages/HomePage";
import NotFoundPage from "@/pages/NotFoundPage";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
];
```

### Protected Routes

Sử dụng `ProtectedRoute` component để protect routes cần authentication:

```tsx
import { Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

// Sử dụng:
export const routes: RouteObject[] = [
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },
];
```

### Route Constants

**Location:** `src/routes/routePaths.ts`

```typescript
export const ROUTE_PATHS = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  NOT_FOUND: '*',
} as const;

// Sử dụng:
import { ROUTE_PATHS } from '@/routes/routePaths';

<Link to={ROUTE_PATHS.DASHBOARD}>Dashboard</Link>
```

### Navigation

```tsx
import { useNavigate, Link } from "react-router-dom";

function MyComponent() {
  const navigate = useNavigate();

  // Programmatic navigation
  const handleClick = () => {
    navigate("/dashboard");
  };

  // Link navigation
  return (
    <div>
      <Link to="/profile">Profile</Link>
      <button onClick={handleClick}>Go to Dashboard</button>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
}
```

---

## 🌍 Environment Variables

**Location:** `.env` (tạo từ `.env.example`)

### Tạo File .env

```bash
cp .env.example .env
```

### Cấu Hình

```env
# API Configuration
VITE_API_URL=http://localhost:8000/api
VITE_API_TIMEOUT=60000

# App Configuration
VITE_APP_NAME=CRM Boilerplate
VITE_APP_VERSION=1.0.0
```

### Sử Dụng

```typescript
// Trong code TypeScript/React
const apiUrl = import.meta.env.VITE_API_URL;
const appName = import.meta.env.VITE_APP_NAME;

// Built-in Vite env variables
const isDev = import.meta.env.DEV; // true in dev mode
const isProd = import.meta.env.PROD; // true in production
const mode = import.meta.env.MODE; // 'development' | 'production'
```

**⚠️ Lưu Ý:**

- Tất cả env variables phải bắt đầu bằng `VITE_` để được expose ra client-side
- Không commit file `.env` vào Git (đã có trong `.gitignore`)
- Chỉ lưu public config trong `.env`, **KHÔNG** lưu secrets/API keys

---

## 🔧 Configuration Files

### Vite Config (`vite.config.ts`)

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
  },
});
```

**Features:**

- ✅ Path alias `@/` → `./src/`
- ✅ React Fast Refresh
- ✅ Dev server port: 5173

### TypeScript Config (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "jsx": "react-jsx",
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

**Features:**

- ✅ Strict mode enabled
- ✅ Path alias support
- ✅ React 18 JSX transform

### Tailwind Config (`tailwind.config.ts`)

```typescript
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // CSS variables mapping
        primary: "hsl(var(--primary))",
        secondary: "hsl(var(--secondary))",
        // ...
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
```

**Features:**

- ✅ Dark mode with `class` strategy
- ✅ CSS variables integration
- ✅ Custom color system
- ✅ Animation plugin

### ESLint Config (`eslint.config.mjs`)

```javascript
export default [
  {
    ignores: [
      "dist/**",
      "node_modules/**",
      "src/components/atoms/**", // Ignore generated shadcn components
    ],
  },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      globals: {
        window: "readonly",
        document: "readonly",
        console: "readonly",
        // ... browser globals
      },
    },
    rules: {
      // React, TypeScript, Prettier rules
    },
  },
];
```

**Features:**

- ✅ Flat Config (ESLint 9)
- ✅ React + TypeScript rules
- ✅ Prettier integration
- ✅ Import ordering
- ✅ Ignore shadcn/ui generated code

### Prettier Config (`.prettierrc`)

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": false,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false
}
```

---

## 📚 Ví Dụ Sử Dụng

### Ví Dụ 1: Fetch Data với React Query

```tsx
// src/queries/useUsers.ts
import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";

export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await api.get("/users");
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

// src/pages/UsersPage.tsx
import { useUsers } from "@/queries/useUsers";
import { Card } from "@/components/atoms/card";
import { Skeleton } from "@/components/atoms/skeleton";

function UsersPage() {
  const { data: users, isLoading, error } = useUsers();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  if (error) {
    return <div className="text-destructive">Error: {error.message}</div>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {users?.map((user) => (
        <Card key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </Card>
      ))}
    </div>
  );
}
```

### Ví Dụ 2: Toast Notifications

```tsx
import { toast } from "sonner";
import { Button } from "@/components/atoms/button";

function MyComponent() {
  const handleSuccess = () => {
    toast.success("Success!", {
      description: "Your action was successful.",
    });
  };

  const handleError = () => {
    toast.error("Error!", {
      description: "Something went wrong.",
    });
  };

  const handleInfo = () => {
    toast.info("Info", {
      description: "This is an informational message.",
    });
  };

  return (
    <div className="space-x-2">
      <Button onClick={handleSuccess}>Show Success</Button>
      <Button onClick={handleError} variant="destructive">
        Show Error
      </Button>
      <Button onClick={handleInfo} variant="outline">
        Show Info
      </Button>
    </div>
  );
}
```

### Ví Dụ 3: Dialog/Modal

```tsx
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/atoms/dialog";
import { Button } from "@/components/atoms/button";

function MyComponent() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end gap-2">
          <Button variant="outline">Cancel</Button>
          <Button variant="destructive">Delete</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

### Ví Dụ 4: Data Table

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/atoms/table";

function UserTable({ users }: { users: User[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>{user.id}</TableCell>
            <TableCell>{user.name}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>
              <Button size="sm">Edit</Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

---

## 🎓 Best Practices

### 1. Component Organization

```
✅ DO: Tổ chức components theo Atomic Design
✅ DO: Export components từ index.ts
✅ DO: Đặt tên file giống tên component (PascalCase)

❌ DON'T: Để tất cả components trong 1 folder
❌ DON'T: Mix business logic vào UI components
```

### 2. State Management

```
✅ DO: Dùng Zustand cho UI state (sidebar, modals)
✅ DO: Dùng React Query cho server data
✅ DO: Keep state gần components cần nó nhất (useState)

❌ DON'T: Lưu server data trong Zustand
❌ DON'T: Lift state lên quá cao khi không cần
```

### 3. Type Safety

```typescript
✅ DO: Định nghĩa interfaces/types cho tất cả data structures
✅ DO: Sử dụng TypeScript strict mode
✅ DO: Avoid 'any' type

❌ DON'T: Disable TypeScript errors bằng @ts-ignore
❌ DON'T: Dùng 'any' type trừ khi thực sự cần
```

### 4. Performance

```
✅ DO: Sử dụng React.memo cho expensive components
✅ DO: Code splitting với React.lazy()
✅ DO: Optimize images (WebP format)

❌ DON'T: Re-render toàn bộ app khi chỉ 1 phần thay đổi
❌ DON'T: Fetch data trong useEffect mà không cleanup
```

---

## 🤝 Contributing

Khi sử dụng boilerplate này cho project của bạn:

1. ✅ Update `package.json` - Đổi tên project, version, description
2. ✅ Update `index.html` - Đổi `<title>` và meta tags
3. ✅ Customize colors - Edit `src/styles/globals.css`
4. ✅ Config environment - Tạo `.env` từ `.env.example`
5. ✅ Remove example pages - Xóa HomePage nếu không cần
6. ✅ Add your features - Bắt đầu code! 🚀

---

## 📄 License

MIT License - Sử dụng tự do cho cả personal và commercial projects.

---

## 🙏 Credits & Acknowledgments

Boilerplate này được xây dựng dựa trên các công nghệ tuyệt vời:

- [**Vite**](https://vitejs.dev/) - Next Generation Frontend Tooling
- [**React**](https://react.dev/) - The library for web and native user interfaces
- [**TypeScript**](https://www.typescriptlang.org/) - JavaScript with syntax for types
- [**Tailwind CSS**](https://tailwindcss.com/) - A utility-first CSS framework
- [**shadcn/ui**](https://ui.shadcn.com/) - Beautifully designed components
- [**Radix UI**](https://www.radix-ui.com/) - Unstyled, accessible components
- [**TanStack Query**](https://tanstack.com/query) - Powerful asynchronous state management
- [**Zustand**](https://zustand-demo.pmnd.rs/) - A small, fast state-management solution
- [**React Router**](https://reactrouter.com/) - Client-side routing
- [**Formik**](https://formik.org/) - Build forms in React, without tears
- [**Axios**](https://axios-http.com/) - Promise based HTTP client

---

## 📞 Support

Nếu có vấn đề hoặc câu hỏi:

1. 🐛 Report bugs - Tạo issue trên repository
2. 💡 Feature requests - Đề xuất tính năng mới
3. 📖 Documentation - Đọc docs của từng library

---

<div align="center">

**Built with ❤️ using React, TypeScript, and Vite**

⭐ Star repo nếu boilerplate này hữu ích cho bạn!

</div>
