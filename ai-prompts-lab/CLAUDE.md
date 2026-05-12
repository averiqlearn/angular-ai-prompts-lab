# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**AiPromptsLab** is an Angular 21 learning/sandbox application for experimenting with AI-assisted code refactoring and improvements. The project demonstrates modern Angular patterns with a focus on code quality and best practices.

**Tech Stack:**
- Angular 21 with standalone components (no NgModule)
- TypeScript 5.9 with strict mode enabled
- Vitest for unit testing
- Tailwind CSS v4 for styling
- RxJS 7.8 for reactive programming

## Directory Structure

```
src/
├── app/                    # Main application component and config
│   ├── app.ts             # Root component with Router
│   ├── app.routes.ts      # Application routes (currently empty)
│   ├── app.config.ts      # Standalone app configuration
│   ├── app.spec.ts        # Root component tests
│   ├── app.html           # Root template
│   ├── app.css            # Root styles
│   └── app.ts
├── examples/              # Example components for learning
│   └── components/        # Feature-specific components
│       └── payments/
│           └── payment-processing.ts  # Payment refactoring example
├── main.ts                # Bootstrap file
├── styles.css             # Global styles
└── index.html             # HTML entry point

public/                     # Static assets
```

## Commands

### Development
- **Start dev server:** `npm start` (or `ng serve`)
  - Runs on `http://localhost:4200/` with hot reload
- **Build production:** `npm run build` (or `ng build`)
  - Outputs to `dist/` directory with optimization
- **Build development:** `npm run watch` (or `ng build --watch --configuration development`)
  - Continuous rebuild mode for iterative development

### Testing
- **Run unit tests:** `npm test` (or `ng test`)
  - Runs all `*.spec.ts` files with Vitest
  - Tests watch for file changes by default
- **Run specific test file:** `ng test --include='src/path/to/file.spec.ts'`

### Code Quality
- **Format with Prettier:** `npx prettier --write .`
  - Config: 100 char line width, single quotes
  - HTML files use Angular parser

## Architecture & Patterns

### Standalone Components
This project uses Angular 21's standalone component model exclusively—no NgModule files. All components use the `imports` array to declare their dependencies:

```typescript
@Component({
  selector: 'app-example',
  imports: [CommonModule, OtherComponent],
  templateUrl: './example.html',
  styleUrl: './example.css'
})
export class ExampleComponent { }
```

### Application Bootstrap
The app bootstraps via standalone config in `app.config.ts`:
- Uses `provideBrowserGlobalErrorListeners()` for error handling
- Routes configured via `provideRouter(routes)` from `app.routes.ts`
- No traditional dependency injection setup required for most use cases

### Signals & Reactivity
The project uses Angular Signals for reactive state management (seen in `App.title = signal('ai-prompts-lab')`). Prefer signals over observables for simple component state.

### Component Organization
- Use one file per component if small (`component.ts` with inline template/styles)
- Use separate files for larger components (`component.ts`, `component.html`, `component.css`)
- Example components in `src/examples/` are intentionally left with refactoring opportunities for learning

### Styling
- Global styles in `src/styles.css`
- Component styles can be inline (small) or in `.css` files (complex)
- Tailwind CSS v4 available via `@tailwindcss/postcss` (check `postcss.config.js` if needed)

## TypeScript Configuration

The project enforces strict TypeScript rules:
- `strict: true` — Full type checking enabled
- `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, etc.
- `noImplicitOverride` — Requires `override` keyword when overriding base class members
- `noPropertyAccessFromIndexSignature` — Prevents unsafe index signature access
- `strictTemplates: true` — Angular templates get full type checking

**Implication:** All code must be strictly typed. Use explicit return types on functions, avoid `any` unless absolutely necessary.

## Testing Strategy

Tests use **Vitest** (Angular 21's modern test runner):
- Test files live alongside source files with `.spec.ts` suffix
- Full TypeScript support and ESM module resolution
- Fast test execution with watch mode by default
- Import `@angular/core/testing` utilities as needed

Example test pattern:
```typescript
import { TestBed } from '@angular/core/testing';
import { MyComponent } from './my.component';

describe('MyComponent', () => {
  let component: MyComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MyComponent]
    });
    component = TestBed.createComponent(MyComponent).componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

## Important Notes

- **No Prettier pre-commit hooks configured** — Format manually or before committing
- **No linter configured** — Use TypeScript strict mode as the quality gate
- **Empty routes** — `app.routes.ts` is intentionally empty; add routes as features grow
- **JSDOM for testing** — Vitest uses JSDOM for DOM APIs in test environment (see `devDependencies`)
- **Example components are intentional** — The `PaymentProcessingComponent` contains nested conditionals and hardcoded logic—this is a learning example, not production code

## Debugging

- **Browser DevTools:** Standard Chrome/Firefox/Safari DevTools; source maps available in development
- **Angular DevTools:** Install the [Angular DevTools extension](https://angular.io/guide/devtools) for component tree inspection and signal monitoring
- **Console logging:** Avoid console logs in production; use a proper logging service if adding more features

## Performance Considerations

- **Change detection:** Standalone components use OnPush by default (recommended)
- **Bundle size:** Monitor with `ng build --stats-json` if bundle grows
- **Development vs. Production:** Development builds skip minification and optimization; `ng build` defaults to production

## Adding New Features

1. **Create component:** `ng generate component feature-name` or manually create file
2. **Import in parent:** Add to parent component's `imports` array
3. **Add routes:** Update `app.routes.ts` with new route definitions
4. **Write tests:** Create `.spec.ts` file alongside component
5. **Style:** Inline styles for small components, separate `.css` files for complex styling
