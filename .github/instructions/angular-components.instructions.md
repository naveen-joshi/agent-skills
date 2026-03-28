---
applyTo: "**/*.ts,**/*.html"
---

# Angular Component Instructions

> Based on the official [Angular Style Guide](https://angular.dev/style-guide) and [Angular Component Guide](https://angular.dev/guide/components).

## File Naming

- Use kebab-case with a type suffix: `user-profile.component.ts`, `auth.service.ts`, `admin.guard.ts`
- Template and style files share the same base name: `user-profile.component.ts`, `user-profile.component.html`, `user-profile.component.css`
- Tests end with `.spec.ts`: `user-profile.component.spec.ts`
- One concept per file — one component, directive, service, or pipe per file

## Project Structure

- All application code lives under `src/`
- **Organize by feature area**, not by type — avoid `components/`, `services/`, `directives/` top-level folders

  ```
  src/
  ├── main.ts
  └── app/
      ├── app.component.ts
      ├── user-profile/
      │   ├── user-profile.component.ts
      │   ├── user-profile.component.html
      │   ├── user-profile.component.css
      │   ├── user-profile.component.spec.ts
      │   └── user-profile.service.ts
      └── checkout/
          ├── payment-info/
          └── purchase-confirmation/
  ```

## Component Anatomy

### Decorator Metadata

- Use `standalone: true` (default in Angular 19+) — import dependencies directly in `imports[]`
- Use separate `templateUrl` and `styleUrl` files for all but trivial components
- Apply an app-specific selector prefix (e.g., `app-`, `mr-`): `selector: 'app-user-profile'`

```ts
@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserProfileComponent implements OnInit {
```

### Class Member Ordering

Group and order members as follows:

1. Injected dependencies (via `inject()`)
2. Inputs (`input()`, `model()`)
3. Outputs (`output()`)
4. Queries (`viewChild()`, `contentChild()`, etc.)
5. Other properties (signals, computed, private state)
6. Lifecycle hooks
7. Methods

### Dependency Injection

Prefer the `inject()` function over constructor parameter injection:

```ts
// ✅ Preferred
export class UserProfileComponent {
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);
}

// ❌ Avoid
export class UserProfileComponent {
  constructor(
    private userService: UserService,
    private router: Router,
  ) {}
}
```

## Signals API (Angular 16+)

Use the modern signals-based API for all new code:

```ts
export class UserProfileComponent {
  // Inputs
  readonly userId = input.required<string>();
  readonly theme = input<"light" | "dark">("light");

  // Two-way binding
  readonly value = model<string>("");

  // Outputs
  readonly saved = output<User>();

  // Computed (derived state)
  protected readonly displayName = computed(
    () => `${this.firstName()} ${this.lastName()}`,
  );

  // Writable signal
  protected readonly isLoading = signal(false);
}
```

### Access Modifiers

- Use `readonly` on properties initialized by Angular (`input`, `output`, `model`, queries)
- Use `protected` for class members used only by the template (not part of the public API)
- Use `private` for internal implementation details

## Templates

### Control Flow

Use the built-in control flow syntax (Angular 17+) over structural directives:

```html
<!-- ✅ Preferred -->
@if (isLoggedIn()) {
<app-dashboard />
} @else {
<app-login />
} @for (item of items(); track item.id) {
<app-item [data]="item" />
} @empty {
<p>No items found.</p>
} @switch (status()) { @case ('loading') { <app-spinner /> } @case ('error') {
<app-error /> } @default { <app-content /> } }
```

### Class and Style Bindings

Prefer `[class.x]` and `[style.x]` bindings over `[ngClass]` / `[ngStyle]`:

```html
<!-- ✅ Preferred -->
<div [class.admin]="isAdmin()" [class.dense]="density() === 'high'">
  <div [style.color]="textColor()" [style.background-color]="bgColor()">
    <!-- ❌ Avoid -->
    <div [ngClass]="{admin: isAdmin(), dense: density() === 'high'}"></div>
  </div>
</div>
```

### Event Handlers

Name event handlers for **what they do**, not the triggering event:

```html
<!-- ✅ Preferred -->
<button (click)="saveUserData()">Save</button>
<textarea (keydown.control.enter)="commitNotes()">

<!-- ❌ Avoid -->
<button (click)="handleClick()">Save</button>
```

### Avoid Complex Template Logic

Move complex logic into `computed()` signals in the component class:

```ts
// ✅ In the component
protected readonly fullName = computed(() =>
  `${this.firstName()} ${this.lastName()}`
);
```

```html
<!-- ✅ Simple template expression -->
<p>{{ fullName() }}</p>
```

## Services

- Use `providedIn: 'root'` for app-wide singletons
- Inject with `inject()` in the service body, not the constructor
- Use `HttpClient` (injected via `inject(HttpClient)`) for HTTP; do not use `fetch` directly
- Always clean up subscriptions — use `takeUntilDestroyed()` or the `async` pipe

```ts
@Injectable({ providedIn: "root" })
export class UserService {
  private readonly http = inject(HttpClient);

  getUser(id: string): Observable<User> {
    return this.http.get<User>(`/api/users/${id}`);
  }
}
```

## Lifecycle Hooks

- Keep lifecycle hooks simple — delegate to well-named methods
- Always implement the TypeScript interface for the lifecycle hook used

```ts
import { Component, OnInit } from '@angular/core';

@Component({ ... })
export class UserProfileComponent implements OnInit {
  ngOnInit() {
    this.loadUserData();
    this.startPolling();
  }
}
```

## Change Detection

- Default to `ChangeDetectionStrategy.OnPush` for all new components
- With OnPush, rely on signal reads, `async` pipe, or explicit `markForCheck()` to trigger updates
- Never call `detectChanges()` unless you have a clear performance justification

## Accessibility

- Use semantic HTML (`<button>`, `<nav>`, `<main>`, `<article>`)
- Provide `aria-label` for icon-only interactive elements
- Use Angular CDK's `A11yModule` for focus traps, live announcements, and keyboard navigation
- Ensure all interactive elements are keyboard-navigable
- Reference [angular.dev/best-practices/a11y](https://angular.dev/best-practices/a11y) for Angular-specific a11y patterns
