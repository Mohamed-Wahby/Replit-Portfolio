# Portfolio Website

## Overview

This is a modern, responsive portfolio website built with React and TypeScript, featuring a single-page application architecture with multiple sections showcasing professional experience, skills, and projects. The application uses a full-stack setup with Express.js backend and PostgreSQL database integration, though currently focuses primarily on the frontend presentation layer.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (@tanstack/react-query) for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component system for consistent, accessible design
- **Styling**: Tailwind CSS with CSS custom properties for theming and responsive design
- **Animations**: Framer Motion for smooth transitions and interactive elements
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Development**: TSX for TypeScript execution during development
- **Production**: ESBuild for server-side bundling and optimization

### Data Storage
- **Primary Database**: PostgreSQL configured through Drizzle ORM
- **Connection**: Neon Database serverless PostgreSQL (@neondatabase/serverless)
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **In-Memory Fallback**: MemStorage implementation for development/testing scenarios
- **Schema Validation**: Zod integration with Drizzle for runtime type checking

### Authentication & Authorization
- **Session Management**: Express sessions with PostgreSQL session storage (connect-pg-simple)
- **User Schema**: Basic user model with username/password authentication structure
- **Security**: Prepared for authentication implementation with user management interfaces

### Component Architecture
- **Design System**: shadcn/ui components providing consistent styling and behavior
- **Layout Structure**: Modular section-based components (About, Timeline, Skills, Projects, Contact)
- **Responsive Design**: Mobile-first approach with breakpoint-based responsive behavior
- **Accessibility**: Radix UI primitives ensure WCAG compliance and keyboard navigation

## External Dependencies

### UI & Styling
- **Radix UI**: Complete set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **shadcn/ui**: Pre-built component system with consistent design patterns
- **Framer Motion**: Animation library for smooth user interactions
- **Lucide React**: Icon system for consistent iconography

### Development & Build Tools
- **Vite**: Fast build tool with hot module replacement and optimized production builds
- **TypeScript**: Static type checking and enhanced developer experience
- **PostCSS**: CSS processing with Tailwind and Autoprefixer plugins
- **ESBuild**: Fast JavaScript/TypeScript bundler for production builds

### Backend Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Modern TypeScript ORM with excellent developer experience
- **Express.js**: Minimal web framework for API endpoints and server-side logic

### Form & Data Handling
- **React Hook Form**: Performant form handling with minimal re-renders
- **Hookform Resolvers**: Validation integration for form schemas
- **Date-fns**: Modern date utility library for date formatting and manipulation

### Development Experience
- **Replit Integration**: Custom plugins for Replit development environment
- **Runtime Error Overlay**: Development error handling and debugging support
- **Hot Module Replacement**: Instant feedback during development through Vite HMR