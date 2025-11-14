# Todo List Application

A modern, full-featured Todo List application built with React, TypeScript, and GraphQL. Manage your tasks efficiently with a beautiful, responsive interface featuring authentication, calendar view, and real-time updates.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure sign up, login, and logout with token-based authentication
- **Todo Management**: Create, read, update, and delete todos with rich metadata
- **Status Tracking**: Mark todos as pending or completed with easy toggle
- **Due Dates**: Set and track due dates for todos with calendar integration
- **Filtering**: Filter todos by status (all, pending, completed)
- **Pagination**: Efficient pagination for large todo lists
- **Statistics**: Real-time overview of total, completed, and in-progress todos

### User Experience
- **Calendar View**: Visualize todos in a monthly calendar format
- **Responsive Design**: Fully responsive UI that works on desktop, tablet, and mobile
- **Smooth Animations**: Polished animations powered by Framer Motion
- **Internationalization**: Multi-language support with i18next
- **Toast Notifications**: User-friendly notifications for all actions
- **Loading States**: Proper loading indicators for better UX

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Redux Toolkit** - State management
- **Apollo Client** - GraphQL client for data fetching
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework

### UI Libraries
- **Headless UI** - Accessible component primitives
- **Heroicons** - Beautiful icon library
- **Catalyst UI** - Custom UI component library
- **Framer Motion** - Animation library
- **React Big Calendar** - Calendar component
- **React DatePicker** - Date selection component

### Forms & Validation
- **Formik** - Form state management
- **Yup** - Schema validation

### Internationalization
- **i18next** - Internationalization framework
- **react-i18next** - React bindings for i18next

### Development Tools
- **ESLint** - Code linting
- **TypeScript** - Static type checking

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v9 or higher) or **yarn**
- **GraphQL API** - A backend API running on `http://localhost:3000/graphql` (or configure your own endpoint)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd todo-list
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**

   Create a `.env` file in the root directory:
   ```env
   VITE_BE_URL=http://localhost:3000
   VITE_BASE_URL=http://localhost:5173
   ```

   Adjust the `VITE_BE_URL` to match your GraphQL API endpoint.

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

## 📜 Available Scripts

### Development
- `npm run dev` - Start the development server
- `npm start` - Preview the production build on port 5173

### Building
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally

### Code Quality
- `npm run lint` - Run ESLint and automatically fix issues
- `npm run lint:check` - Check for linting errors without fixing

## 📁 Project Structure

```
todo-list/
├── public/                 # Static assets
├── src/
│   ├── apollo/            # Apollo Client configuration
│   ├── assets/            # Images and static assets
│   ├── components/        # React components
│   │   ├── auth/         # Authentication components
│   │   ├── catalyst/     # UI component library
│   │   └── ...           # Feature components
│   ├── contexts/         # React contexts
│   ├── features/         # Redux slices (feature-based)
│   │   ├── todos/       # Todo-related state
│   │   └── user/        # User-related state
│   ├── graphql/          # GraphQL queries and mutations
│   │   ├── mutations/   # GraphQL mutations
│   │   └── queries/     # GraphQL queries
│   ├── hooks/            # Custom React hooks
│   ├── locales/          # Translation files
│   ├── pages/            # Page components
│   ├── providers/        # Context providers
│   ├── routes/           # Route components
│   ├── store/            # Redux store configuration
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   ├── App.tsx           # Root component
│   └── main.tsx          # Entry point
├── .env                  # Environment variables (create this)
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
└── tailwind.config.js    # Tailwind CSS configuration
```

## 🔐 Authentication

The application uses token-based authentication:
- Tokens are stored in `localStorage`
- Protected routes require authentication
- Automatic token attachment to GraphQL requests via Apollo Client

## 🌐 GraphQL API

The application expects a GraphQL API with the following schema:

### Mutations
- `signUp` - User registration
- `loginUser` - User authentication
- `createTodo` - Create a new todo
- `updateTodo` - Update an existing todo
- `updateTodoStatus` - Update todo status
- `deleteTodo` - Delete a todo

### Queries
- `getTodos` - Fetch todos with pagination and filtering
- `getTodosCount` - Get todo statistics
- `getCalendarTodos` - Fetch todos for calendar view

## 🎨 Styling

The application uses **Tailwind CSS** for styling with:
- Custom color palette
- Responsive breakpoints
- Utility-first approach
- Dark mode support (where applicable)

## 🔄 State Management

State is managed using **Redux Toolkit** with feature-based slices:
- `todoSlice` - Manages todos, filters, pagination, and counts
- `userSlice` - Manages user authentication and profile

## 🌍 Internationalization

The app supports multiple languages via i18next. Currently configured for English, with translation files located in `src/locales/en/`.

## 🚀 Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Preview the build**
   ```bash
   npm run preview
   ```

3. **Deploy the `dist/` folder** to your preferred hosting platform:
   - Vercel
   - Netlify
   - AWS S3 + CloudFront
   - Any static hosting service

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_BE_URL` | GraphQL API endpoint | `http://localhost:3000` |
| `VITE_BASE_URL` | Frontend base URL | `http://localhost:5173` |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🐛 Troubleshooting

### Module Not Found Errors
If you encounter module-related errors, try:
```bash
rm -rf node_modules package-lock.json
npm install
```

### GraphQL Connection Issues
- Verify your API is running on the correct port
- Check the `VITE_BE_URL` in your `.env` file
- Ensure CORS is properly configured on your backend

### Build Errors
- Run `npm run lint` to identify and fix code issues
- Ensure all TypeScript types are properly defined
- Check that all imports are correct



For issues, questions, or contributions, please open an issue on the repository.

---

