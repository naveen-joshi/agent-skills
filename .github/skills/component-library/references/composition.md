# Composition Patterns

## 1. Content Projection

Use when a component should accept flexible child content while keeping a stable shell.

```html
// Usage
<app-card>
  <h2 cardHeader>Profile</h2>
  <p>Card body content</p>
</app-card>
```

```ts
@Component({
  selector: "app-card",
  standalone: true,
  template: `
    <article class="card">
      <header class="card-header">
        <ng-content select="[cardHeader]" />
      </header>
      <section class="card-body">
        <ng-content />
      </section>
    </article>
  `,
})
export class CardComponent {}
```

**When to use**: Card, panel, alert, layout primitives

## 2. Template Inputs

Use when consumers need control over how repeated content is rendered.

```html
// Usage
<app-list [items]="users" [itemTemplate]="userTemplate" />

<ng-template #userTemplate let-user>
  <strong>{{ user.name }}</strong>
</ng-template>
```

```ts
@Component({
  selector: "app-list",
  standalone: true,
  template: `
    <ul>
      @for (item of items(); track item.id) {
        <li>
          <ng-container
            *ngTemplateOutlet="
              itemTemplate() ?? defaultTemplate;
              context: { $implicit: item }
            "
          />
        </li>
      }
    </ul>

    <ng-template #defaultTemplate let-item>
      {{ item.label }}
    </ng-template>
  `,
})
export class ListComponent<T extends { id: string; label: string }> {
  readonly items = input.required<readonly T[]>();
  readonly itemTemplate = input<TemplateRef<{ $implicit: T }> | null>(null);
}
```

**When to use**: List, table row renderers, timeline entries

## 3. Named Slots

Use when a component has multiple named areas for custom content.

```html
<app-panel>
  <h2 panelHeader>Title</h2>
  <p>Card content goes here</p>
  <button panelActions>Save</button>
  <span panelFooter>Last updated: today</span>
</app-panel>

<!-- Component template -->
<section class="panel">
  <header><ng-content select="[panelHeader]" /></header>
  <main><ng-content /></main>
  <div class="actions"><ng-content select="[panelActions]" /></div>
  <footer><ng-content select="[panelFooter]" /></footer>
</section>
```

**When to use**: Card, Dialog, Page Layout, Panel

## 4. Controlled + Uncontrolled

Support both patterns for form-like components.

```ts
@Component({
  selector: "app-input",
  standalone: true,
  template: ` <input [value]="effectiveValue()" (input)="onInput($event)" /> `,
})
export class InputComponent {
  readonly value = model<string | null>(null); // Controlled if parent binds to it
  readonly defaultValue = input(""); // Fallback for uncontrolled usage

  private readonly localValue = signal(this.defaultValue());

  readonly effectiveValue = computed(() => this.value() ?? this.localValue());

  protected onInput(event: Event): void {
    const nextValue = (event.target as HTMLInputElement).value;

    if (this.value() === null) {
      this.localValue.set(nextValue);
    }

    this.value.set(nextValue);
  }
}
```

**When to use**: Input, Checkbox, Select, Toggle, DatePicker
