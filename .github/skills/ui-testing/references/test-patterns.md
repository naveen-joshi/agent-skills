# Advanced Test Patterns

## Testing Signal and Service State

```ts
import { TestBed } from "@angular/core/testing";

import { CounterStore } from "./counter.store";

describe("CounterStore", () => {
  let store: CounterStore;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CounterStore],
    });
    store = TestBed.inject(CounterStore);
  });

  it("increments the counter", () => {
    store.increment();
    expect(store.count()).toBe(1);
  });
});
```

## Testing with Dependency Injection Providers

```ts
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import { AuthService } from "../auth/auth.service";
import { UserBadgeComponent } from "./user-badge.component";

describe("UserBadgeComponent", () => {
  let fixture: ComponentFixture<UserBadgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserBadgeComponent],
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: { userName: () => "Alex" },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(UserBadgeComponent);
    fixture.detectChanges();
  });

  it("renders authenticated user name", () => {
    expect(fixture.nativeElement.textContent).toContain("Alex");
  });
});
```

## Testing Dialogs and CDK Overlays

```ts
import { OverlayContainer } from "@angular/cdk/overlay";
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ConfirmDialogHostComponent } from "./confirm-dialog-host.component";

describe("ConfirmDialogHostComponent", () => {
  let fixture: ComponentFixture<ConfirmDialogHostComponent>;
  let overlayContainer: OverlayContainer;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmDialogHostComponent],
    }).compileComponents();

    overlayContainer = TestBed.inject(OverlayContainer);
    fixture = TestBed.createComponent(ConfirmDialogHostComponent);
    fixture.detectChanges();
  });

  it("renders dialog content in overlay container", () => {
    fixture.componentInstance.openDialog();
    fixture.detectChanges();

    const overlayText =
      overlayContainer.getContainerElement().textContent ?? "";
    expect(overlayText).toContain("Confirm action");
  });
});
```

## Testing Responsive Behavior

```ts
test("renders mobile layout", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/dashboard");
  await expect(page.getByTestId("sidebar")).not.toBeVisible();
  await expect(page.getByTestId("mobile-menu")).toBeVisible();
});

test("renders desktop layout", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/dashboard");
  await expect(page.getByTestId("sidebar")).toBeVisible();
  await expect(page.getByTestId("mobile-menu")).not.toBeVisible();
});
```

## Testing Loading States

```ts
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { UserProfileComponent } from "./user-profile.component";

describe("UserProfileComponent", () => {
  let fixture: ComponentFixture<UserProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserProfileComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UserProfileComponent);
  });

  it("shows skeleton while loading", () => {
    fixture.componentInstance.isLoading.set(true);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector("[role='status']")).toBeTruthy();
    expect(fixture.nativeElement.textContent).not.toContain("John Doe");
  });

  it("shows content after loading", () => {
    fixture.componentInstance.isLoading.set(false);
    fixture.componentInstance.user.set({ id: "123", name: "John Doe" });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain("John Doe");
    expect(fixture.nativeElement.querySelector("[role='status']")).toBeNull();
  });
});
```

## Testing HTTP Error States

```ts
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";

import { UserService } from "./user.service";
import { provideHttpClient } from "@angular/common/http";

describe("UserService", () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [UserService, provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it("returns an error when backend fails", () => {
    let capturedError: string | undefined;

    service.loadUser("123").subscribe({
      next: () => fail("Expected request to fail"),
      error: (err: Error) => {
        capturedError = err.message;
      },
    });

    const req = httpMock.expectOne("/api/users/123");
    req.flush("Server error", {
      status: 500,
      statusText: "Internal Server Error",
    });

    expect(capturedError).toContain("500");
  });
});
```

## Testing Keyboard Navigation

```ts
it("supports keyboard selection", () => {
  const trigger = fixture.nativeElement.querySelector(
    "[role='combobox']",
  ) as HTMLElement;
  trigger.focus();

  trigger.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
  fixture.detectChanges();
  expect(fixture.nativeElement.textContent).toContain("Alpha");

  trigger.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
  fixture.detectChanges();
  expect(fixture.nativeElement.textContent).toContain("Beta");

  trigger.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
  fixture.detectChanges();
  expect(trigger.textContent).toContain("Beta");
});
```

## Accessibility Testing with Playwright + axe-core

```ts
import AxeBuilder from "@axe-core/playwright";

test("has no critical accessibility violations", async ({ page }) => {
  await page.goto("/navigation");

  const results = await new AxeBuilder({ page }).analyze();
  const criticalViolations = results.violations.filter(
    (violation) => violation.impact === "critical",
  );

  expect(criticalViolations).toEqual([]);
});
```
