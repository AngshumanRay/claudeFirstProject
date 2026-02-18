# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

React + TypeScript feedback app built with Vite.

## Commands

- `npm run dev` — Start dev server
- `npm run build` — Type-check and build for production
- `npm test` — Run all tests (vitest)
- `npm run lint` — Lint with ESLint

## Architecture

- `src/components/` — React components
- `src/components/FeedbackButton.tsx` — Feedback button with form and thank-you state
- `src/test-setup.ts` — Vitest setup (jest-dom matchers, cleanup)
- Tests live next to components as `*.test.tsx`

## Conventions

- Functional components with hooks
- Vitest + React Testing Library for tests
- TypeScript strict mode
