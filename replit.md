# Overview

This is a social media application called "fit check" focused on fashion and outfit sharing. The app allows users to share daily outfit photos, discover new styles, and connect with friends through a Y2K-inspired aesthetic. Users can post outfit images with captions, like and comment on posts, follow other users, and explore trending fashion content.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built with React 18 and TypeScript, using Vite as the build tool and development server. The application follows a component-based architecture with:

- **UI Framework**: Utilizes shadcn/ui components with Radix UI primitives for accessible, customizable components
- **Styling**: TailwindCSS with a custom design system featuring Y2K-inspired colors and typography (Inter and Space Grotesk fonts)
- **State Management**: React Query (@tanstack/react-query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation schemas

## Backend Architecture
The backend uses Express.js with TypeScript, following a layered architecture:

- **Web Framework**: Express.js with custom middleware for request logging and error handling
- **Database Layer**: Drizzle ORM with PostgreSQL, providing type-safe database operations
- **Authentication**: OpenID Connect integration with Replit Auth using Passport.js
- **Session Management**: Express sessions stored in PostgreSQL using connect-pg-simple
- **API Design**: RESTful endpoints for posts, users, brands, likes, comments, and follows

## Database Design
PostgreSQL database with the following key entities:

- **Users**: Stores user profiles with authentication data from Replit
- **Posts**: Outfit posts with image URLs, captions, and time-of-day metadata
- **Brands**: Fashion brands that can be tagged in posts
- **PostBrandTags**: Many-to-many relationship between posts and brands
- **Likes/Comments/Follows**: Social interaction entities
- **Sessions**: Server-side session storage for authentication

## Authentication & Authorization
- **Primary Auth**: Replit OpenID Connect integration
- **Session Management**: Server-side sessions with PostgreSQL storage
- **Authorization**: Middleware-based authentication checks on protected routes
- **Security**: HTTPOnly cookies, secure session configuration

## Development Environment
- **Hot Reloading**: Vite development server with HMR
- **TypeScript**: Full type safety across frontend and backend
- **Code Organization**: Monorepo structure with shared schema between client and server
- **Build Process**: Vite for frontend bundling, esbuild for backend compilation

# External Dependencies

## Core Infrastructure
- **Database**: PostgreSQL via Neon Database (@neondatabase/serverless)
- **Authentication Provider**: Replit OpenID Connect
- **Build Tools**: Vite (frontend), esbuild (backend), TypeScript compiler

## UI and Styling
- **Component Library**: Radix UI primitives for accessibility
- **Design System**: shadcn/ui components with TailwindCSS
- **Icons**: Lucide React icon library
- **Fonts**: Google Fonts (Inter, Space Grotesk)

## Backend Services
- **ORM**: Drizzle ORM with drizzle-kit for migrations
- **Session Store**: PostgreSQL session storage via connect-pg-simple
- **Validation**: Zod schemas for type-safe data validation
- **Authentication**: openid-client with Passport.js strategy

## Development Tools
- **Package Manager**: npm with package-lock.json
- **Linting/Formatting**: TypeScript strict mode, PostCSS with Autoprefixer
- **Development Server**: Vite with React Fast Refresh and runtime error overlay