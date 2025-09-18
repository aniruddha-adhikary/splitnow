# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a PayNow QR code generator application for splitting bills, built with React, TypeScript, and Vite.

## Key Commands

```bash
# Development
npm run dev          # Start dev server with hot module replacement

# Build & Production
npm run build        # Type check with tsc and build for production
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint on all files
npx tsc --noEmit    # Type check without emitting files
```

## Architecture

This is a Vite-based React application using:
- **Build Tool**: Vite with SWC for fast refresh
- **Framework**: React 19 with TypeScript
- **Type System**: TypeScript with composite project configuration (tsconfig.app.json for app code, tsconfig.node.json for config files)
- **Styling**: CSS modules with standard CSS files
- **Entry Point**: src/main.tsx renders App component to root element

The application structure follows standard Vite/React patterns with source code in `/src` and static assets in `/public`.