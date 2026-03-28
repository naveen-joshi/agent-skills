---
applyTo: "**/*.spec.ts,**/*.spec.js"
---

# Angular Testing Instructions

## General Principles

- Test **behavior**, not implementation details
- Each test should be independent and not rely on execution order
- Use descriptive `it`/`test` names that form readable sentences:
  `it('displays an error message when the email is invalid')`
- Follow Arrange-Act-Assert:
  ```ts
  // Arrange — configure TestBed, create fixture
  // Act — trigger user action or call method
  // Assert — verify expected DOM or state
  ```

## Component Testing with TestBed

```ts
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { UserProfileComponent } from "./user-profile.component";

describe("UserProfileComponent", () => {
  let component: UserProfileComponent;
  let fixture: ComponentFixture<UserProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserProfileComponent], // standalone component
    }).compileComponents();

    fixture = TestBed.createComponent(UserProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("renders the user name", () => {
    const el = fixture.nativeElement.querySelector("h2");
    expect(el.textContent).toContain("Jane Doe");
  });
});
```

### Testing with Input Signals

Use `TestBed.runInInjectionContext` or `fixture.componentRef.setInput()` for signal inputs:

```ts
it("displays the correct user", () => {
  fixture.componentRef.setInput("userId", "123");
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector("h1").textContent).toContain(
    "Jane",
  );
});
```

## Service Testing

```ts
import { TestBed } from "@angular/core/testing";
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { provideHttpClient } from "@angular/common/http";
import { UserService } from "./user.service";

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

  afterEach(() => httpMock.verify());

  it("fetches a user by id", () => {
    service.getUser("1").subscribe((user) => expect(user.name).toBe("Jane"));
    const req = httpMock.expectOne("/api/users/1");
    expect(req.request.method).toBe("GET");
    req.flush({ name: "Jane" });
  });
});
```

## Async Testing

- Use `fakeAsync` + `tick()` for timer-based async code
- Use `async`/`await` with `fixture.whenStable()` for promise-based code
- Use `done` callback for observable-based tests when necessary

```ts
it("loads data after delay", fakeAsync(() => {
  component.loadData();
  tick(500);
  fixture.detectChanges();
  expect(component.isLoading()).toBe(false);
}));
```

## Mocking Dependencies

- Use `jasmine.createSpyObj()` or `jest.fn()` for service mocks
- Provide mocks via `TestBed.configureTestingModule({ providers: [{ provide: UserService, useValue: mockUserService }] })`
- Prefer `provideHttpClientTesting()` for HTTP — never mock `HttpClient` directly
- Use `HttpTestingController` to assert request details before flushing

## Testing Signals & Change Detection

- With `OnPush` components, always call `fixture.detectChanges()` after mutating inputs
- Signal reads are synchronous — no need for `async`/`fakeAsync` unless triggering HTTP or timers
- Use `TestBed.flushEffects()` (Angular 19+) to flush pending signal effects in tests

## E2E Testing (Playwright)

- Use Playwright for end-to-end and visual regression tests
- Use `page.goto` with `{ waitUntil: 'networkidle' }` for stable page loads
- Isolate tests from live data — use deterministic mock data or fixtures
- Name screenshots descriptively: `component-name-state-viewport.png`
- Run Angular dev server or use `ng serve` before Playwright tests

## Coverage

- Aim for meaningful coverage, not 100% — focus on critical paths and edge cases
- Use risk-based depth:
  - **Low risk** (purely presentational/layout): smoke test or documented deferment
  - **Medium risk** (stateful/interactive): behavior tests for key paths
  - **High risk** (critical/async/form/business logic): comprehensive coverage
- New reusable or critical components should ship with tests for default render and key interactions
- If tests are deferred, add a tracked `// TODO(test):` comment with clear scope and reason
