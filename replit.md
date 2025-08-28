# replit.md

## Overview

PremiumEstate is a comprehensive full-stack real estate and lifestyle services platform built with modern web technologies. The application provides a marketplace for property listings (buying, selling, renting) while integrating premium lifestyle services including plumbing, electrical, healthcare, grocery delivery, transportation, and concierge services. The platform serves three main user roles: buyers who search for properties and book services, property owners who manage listings, and service providers who offer various lifestyle services.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript running on Vite for fast development and optimized builds
- **UI Library**: Radix UI primitives with shadcn/ui components for consistent design system
- **Styling**: Tailwind CSS with CSS variables for theme customization
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe forms

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with proper HTTP status codes and error handling
- **File Uploads**: Multer middleware for handling image uploads with validation
- **Session Management**: Express session with PostgreSQL store
- **WebSocket Support**: WebSocket Server for real-time features

### Database & Data Layer
- **Database**: PostgreSQL with Neon serverless connections
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Schema**: Comprehensive relational schema covering users, properties, services, bookings, favorites, reviews, and notifications
- **Migrations**: Drizzle Kit for database schema management

### Authentication & Authorization
- **Authentication**: Replit OpenID Connect (OIDC) integration with Passport.js
- **Session Storage**: PostgreSQL-backed sessions with connect-pg-simple
- **User Roles**: Role-based access control (buyer, owner, provider) with different dashboard experiences
- **Security**: HTTP-only cookies, CSRF protection, and secure session configuration

### File Management
- **Upload Handling**: Multer with file type validation (images: jpeg, jpg, png, webp)
- **Size Limits**: 10MB file size limit with proper error handling
- **Storage**: Local file system with upload directory management

### Development & Build
- **Development**: Hot Module Replacement (HMR) with Vite dev server
- **Build Process**: Separate client and server builds - Vite for frontend, esbuild for backend
- **Development Tools**: Runtime error overlay for better debugging experience
- **TypeScript**: Strict mode enabled with path mapping for clean imports

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database with connection pooling
- **WebSocket Support**: Custom WebSocket constructor for Neon compatibility

### Authentication Services
- **Replit OIDC**: OpenID Connect authentication provider
- **Passport.js**: Authentication middleware with OpenID Connect strategy

### Development Tools
- **Replit Integration**: Custom Vite plugins for Replit development environment
- **Cartographer**: Replit's development tool integration

### UI Component Libraries
- **Radix UI**: Comprehensive set of accessible React components
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component system built on Radix UI

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx & tailwind-merge**: Conditional CSS class handling
- **nanoid**: Unique ID generation
- **memoizee**: Function memoization for performance optimization