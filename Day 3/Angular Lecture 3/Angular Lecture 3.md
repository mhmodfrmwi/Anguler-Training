# 🛒 Angular firstEcommerce — Complete Study Notes

#angular #ecommerce #typescript #lecture-notes

---

## 📚 Table of Contents

- [[#🏗️ 1. Project Overview]]
- [[#🌳 2. Application Architecture]]
- [[#🔀 3. Angular Routing (Deep Dive)]]
- [[#🧩 4. Components]]
- [[#🎨 5. Directives]]
- [[#🔧 6. Pipes]]
- [[#🏷️ 7. Models & Interfaces]]
- [[#📡 8. Signals]]
- [[#🚀 9. How the App Boots]]
- [[#📝 10. Quick Reference Cheat Sheet]]

---

## 🏗️ 1. Project Overview

> [!INFO] What is this project? **firstEcommerce** is a beginner Angular 21 app that teaches the core building blocks of Angular through a simple product catalogue. It was built with **Angular CLI v21.2.8** and uses **standalone components** (no `NgModule`).

### Tech Stack

|Tool|Version|Purpose|
|---|---|---|
|Angular|21.2.8|Framework|
|TypeScript|Latest|Language|
|Bootstrap|CDN|Styling|
|Vite|Built-in|Dev Server & Bundler|
|Vitest|Built-in|Unit Testing|

### Key Angular Concepts Covered

- ✅ Standalone Components
- ✅ Angular Router (basic, nested, lazy-loaded, wildcard)
- ✅ Built-in Pipes
- ✅ Custom Pipes
- ✅ Custom Attribute Directives
- ✅ `HostListener` decorator
- ✅ Signals (`signal()`)
- ✅ `@for` control flow
- ✅ Property & Event Binding
- ✅ Route Parameters (`paramMap`)

---

## 🌳 2. Application Architecture

### File Structure

```
firstEcommerce/
└── src/
    ├── main.ts                   ← App entry point
    ├── index.html
    ├── styles.css
    └── app/
        ├── app.ts                ← Root Component
        ├── app.html
        ├── app.css
        ├── app.config.ts         ← App configuration (providers)
        ├── app.routes.ts         ← All route definitions
        ├── models/
        │   └── iproduct.ts       ← Product interface
        ├── components/
        │   ├── navbar/           ← Navigation bar
        │   ├── home/             ← Home page (has child routes)
        │   ├── about/            ← About page (lazy loaded)
        │   ├── products/         ← Products listing
        │   ├── product-details/  ← Single product view
        │   ├── tv/               ← Child of Home
        │   ├── laptop/           ← Child of Home
        │   ├── not-found/        ← 404 page
        │   └── test/             ← Pipe testing sandbox
        ├── directives/
        │   ├── highlight.ts      ← Yellow BG directive
        │   └── scale-element.ts  ← Hover scale directive
        └── pipes/
            ├── star-pipe.ts      ← ⭐ rating display
            └── truncate-pipe.ts  ← Text truncation
```

### Component Tree Diagram

```
                    ┌─────────────┐
                    │   App Root  │  (app.ts)
                    │  <app-root> │
                    └──────┬──────┘
                           │
              ┌────────────┴────────────┐
              │                         │
       ┌──────┴──────┐         ┌────────┴────────┐
       │   Navbar    │         │  <router-outlet> │
       │ <app-navbar>│         │  (dynamic area)  │
       └─────────────┘         └────────┬─────────┘
                                        │
              ┌─────────────────────────┼──────────────────────┐
              │                         │                       │
       ┌──────┴──────┐         ┌────────┴────────┐    ┌────────┴────────┐
       │    Home     │         │    Products     │    │  ProductDetails │
       │  /home      │         │   /products     │    │/productDetails/:id│
       └──────┬──────┘         └─────────────────┘    └─────────────────┘
              │
     ┌────────┴────────┐
     │  child outlet   │
     ├──────┬──────────┤
     │  Tv  │  Laptop  │
     │/tv   │ /laptop  │
     └──────┴──────────┘
```

---

## 🔀 3. Angular Routing (Deep Dive)

> [!TIP] Routing is the core topic of this lecture. Study each route type carefully!

### 3.1 Route Configuration — `app.routes.ts`

```typescript
import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Products } from './components/products/products';
import { NotFound } from './components/not-found/not-found';
import { Tv } from './components/tv/tv';
import { Laptop } from './components/laptop/laptop';
import { ProductDetails } from './components/product-details/product-details';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },  // ← Redirect
    { path: 'home', component: Home, children: [          // ← Nested Routes
        { path: 'tv', component: Tv },
        { path: 'laptop', component: Laptop }
    ]},
    { path: 'about', loadComponent: () =>                 // ← Lazy Loading
        import('./components/about/about').then(c => c.About)
    },
    { path: 'products', component: Products },             // ← Normal Route
    { path: 'productDetails/:id', component: ProductDetails }, // ← Route Param
    { path: '**', component: NotFound }                   // ← Wildcard 404
];
```

### 3.2 Route Types — Visual Summary

```
ROUTE TYPES IN THIS PROJECT
═══════════════════════════

① REDIRECT ROUTE
   path: ''  ──redirect──▶  path: 'home'
   Used for: Default page when app loads

② BASIC ROUTE
   /products  ──renders──▶  <Products> component
   Used for: Direct navigation

③ NESTED (CHILD) ROUTES
   /home  ──renders──▶  <Home>
     └── /home/tv      ──renders──▶  <Tv>   (inside Home's <router-outlet>)
     └── /home/laptop  ──renders──▶  <Laptop>

④ LAZY LOADED ROUTE
   /about  ──dynamic import()──▶  <About>
   JS bundle is NOT loaded until user navigates here ✨

⑤ ROUTE WITH PARAMETER
   /productDetails/1  ──renders──▶  <ProductDetails>  (id = "1")
   /productDetails/2  ──renders──▶  <ProductDetails>  (id = "2")

⑥ WILDCARD ROUTE  (**) — MUST be LAST!
   /anything-else  ──renders──▶  <NotFound>
```

### 3.3 Setting Up the Router — `app.config.ts`

```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),  // ← Global error handling
    provideRouter(routes)                  // ← Registers all routes
  ]
};
```

> [!NOTE] `provideRouter(routes)` is the **standalone** way to register routing. In older Angular, you used `RouterModule.forRoot(routes)` inside a `NgModule`.

### 3.4 Router Directives in Templates

#### `RouterLink` — Navigate without page reload

```html
<!-- Simple link -->
<a routerLink="home">Home</a>

<!-- Dynamic link with variable (used in products list) -->
<a [routerLink]="['/productDetails', p.id]">Show Details</a>

<!-- Child route link (used inside Home component) -->
<a routerLink="tv">Tv</a>
```

#### `RouterLinkActive` — Highlight the active link

```html
<!-- Adds 'bg-danger' CSS class when this route is active -->
<a routerLink="home" routerLinkActive="bg-danger">Home</a>
```

#### `<router-outlet>` — Where matched components render

```html
<!-- In app.html — renders top-level routes -->
<app-navbar></app-navbar>
<router-outlet></router-outlet>

<!-- In home.html — renders child routes (tv, laptop) -->
<p>home works!</p>
<a routerLink="tv">Tv</a>
<a routerLink="laptop">Laptop</a>
<router-outlet></router-outlet>  ← Child outlet!
```

### 3.5 Reading Route Parameters — `ProductDetails`

```typescript
export class ProductDetails {
  products = signal([
    { id: 1, name: "prod1", price: 2000, rate: 3, imgSrc: 'a.jpg' },
    { id: 2, name: "prod2", price: 3000, rate: 4, imgSrc: 'b.jpg' },
    { id: 3, name: "prod3", price: 4000, rate: 5, imgSrc: 'c.jpg' },
  ]);

  id: string | null = "";
  product: any;

  constructor(private route: ActivatedRoute) {
    // Subscribe to route parameter changes
    this.route.paramMap.subscribe(params => {
      this.id = params.get('id');          // ← Get ':id' from URL
      this.product = this.products().find(p => p.id == Number(this.id));
    });
  }
}
```

```
URL: /productDetails/2
                    ↑
          params.get('id') returns "2"  (always a string!)
          Number("2") converts to 2    (number for comparison)
```

### 3.6 Lazy Loading Explained

```
❌ EAGER LOADING (default)
   App loads → Downloads ALL component JS → Ready
   🐌 Slower initial load, even for pages user never visits

✅ LAZY LOADING (/about route)
   App loads → Skips About JS → Ready
   User clicks "About" → Downloads About JS → Renders
   🚀 Faster initial load!

Code:
   { 
     path: 'about',
     loadComponent: () => import('./components/about/about').then(c => c.About)
   }
   
   The import() is a dynamic ES module import.
   .then(c => c.About) extracts the named export 'About'.
```

---

## 🧩 4. Components

> [!INFO] All components in this project are **Standalone** — they declare their own imports, no NgModule needed.

### 4.1 Root Component — `app.ts`

```typescript
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Home, Test],  // ← Direct imports
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('firstEcommerce');  // ← Signal usage
}
```

### 4.2 Navbar Component

**Purpose:** Navigation bar shown on every page.

```typescript
// navbar.ts
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],  // ← Must import router directives!
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {}
```

```html
<!-- navbar.html - key routing parts -->
<a routerLink="home" routerLinkActive="bg-danger">Home</a>
<a routerLink="about" routerLinkActive="bg-danger">About</a>
<a routerLink="products" routerLinkActive="bg-danger">Products</a>
```

> [!WARNING] You must **import** `RouterLink` and `RouterLinkActive` in standalone components that use them. Forgetting this causes a template error!

### 4.3 Home Component (with Child Routes)

```typescript
// home.ts — Must import RouterOutlet for child routes to work!
@Component({
  selector: 'app-home',
  imports: [RouterOutlet, RouterLinkWithHref],
  templateUrl: './home.html',
})
export class Home {}
```

```html
<!-- home.html -->
<p>home works!</p>
<a routerLink="tv">Tv</a>       <!-- relative child route -->
<a routerLink="laptop">Laptop</a>
<router-outlet></router-outlet>  <!-- child components render here -->
```

### 4.4 Products Component — The Star Component

**Purpose:** Displays a grid of products using all the custom features.

```typescript
// products.ts
@Component({
  selector: 'app-products',
  imports: [RouterLink, Highlight, ScaleElement, StarPipe],  // ← All custom imports
  templateUrl: './products.html',
})
export class Products {
  products = signal<Iproduct>([
    { id: 1, name: "prod1", price: 2000, rate: 3, imgSrc: 'a.jpg' },
    { id: 2, name: "prod2", price: 3000, rate: 4, imgSrc: 'b.jpg' },
    { id: 3, name: "prod3", price: 4000, rate: 5, imgSrc: 'c.jpg' },
  ]);
}
```

```html
<!-- products.html — Modern @for control flow -->
@for (p of products(); track p.id) {
  <div class="card" appScaleElement>               <!-- ScaleElement directive -->
    <img [src]="p.imgSrc">                         <!-- Property binding -->
    <h5 appHighlight>{{p.name}}</h5>               <!-- Highlight directive -->
    <p>{{p.price}}</p>
    <p>{{p.rate | star :7 }}</p>                   <!-- StarPipe with argument -->
    <a [routerLink]="['/productDetails', p.id]">Show Details</a>
  </div>
}
```

> [!TIP] `products()` — Note the parentheses! Signals are functions, you must **call** them to get the value.

### 4.5 Test Component — Pipe Playground

```typescript
export class Test {
  CapitalName = "AHMED";
  smallName   = "ahmed";
  name        = "ahmed";
  date        = new Date();
  obj         = { id: 1, name: "sara" };
  price       = 2000;
  para        = "Lorem ipsum..."; // long text
}
```

```html
<!-- All built-in pipe demonstrations -->
<p>{{ CapitalName | lowercase }}</p>   <!-- ahmed -->
<p>{{ smallName | uppercase }}</p>     <!-- AHMED -->
<p>{{ name | titlecase }}</p>          <!-- Ahmed -->
<p>{{ obj | json }}</p>                <!-- {"id":1,"name":"sara"} -->
<p>{{ date | date: 'short' }}</p>      <!-- 5/1/26, 3:00 PM -->
<p>{{ price | currency: 'EGP' }}</p>  <!-- EGP 2,000.00 -->
<p>{{ para | truncate: 2000 }}</p>     <!-- custom truncate pipe -->
```

### 4.6 Component Summary Table

|Component|Route|Special Feature|Imports Needed|
|---|---|---|---|
|`Navbar`|(always visible)|`routerLinkActive`|`RouterLink`, `RouterLinkActive`|
|`Home`|`/home`|Has child `<router-outlet>`|`RouterOutlet`, `RouterLinkWithHref`|
|`Tv`|`/home/tv`|Child of Home|—|
|`Laptop`|`/home/laptop`|Child of Home|—|
|`About`|`/about`|Lazy loaded|—|
|`Products`|`/products`|Uses directives & pipe|`RouterLink`, `Highlight`, `ScaleElement`, `StarPipe`|
|`ProductDetails`|`/productDetails/:id`|Reads route param|`ActivatedRoute`, `RouterLink`|
|`NotFound`|`**`|404 fallback|—|
|`Test`|(not routed)|Pipe sandbox|`CommonModule`, `TruncatePipe`|

---

## 🎨 5. Directives

> [!INFO] **Directives** add behavior or change appearance of DOM elements. They use a CSS-selector-like `selector` to attach to elements.

### 5.1 What is a Directive?

```
Regular HTML element:   <div>Hello</div>
With a directive:       <div appHighlight>Hello</div>
                               ↑
                   Angular finds this attribute, creates
                   the Highlight directive class, and runs
                   the constructor on that div element.
```

### 5.2 `Highlight` Directive — Static Style

**File:** `directives/highlight.ts` **Purpose:** Give any element a yellow background color.

```typescript
import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appHighlight]',   // ← Matches any element with appHighlight attribute
})
export class Highlight {
  constructor(private el: ElementRef) {
    console.log(el);
    el.nativeElement.style.backgroundColor = 'yellow';  // ← Direct DOM access
  }
}
```

```
How it works:
  Template: <h5 appHighlight>prod1</h5>
                ↑
  Angular sees [appHighlight] → creates Highlight instance
  → injects ElementRef (reference to the <h5> DOM element)
  → constructor runs → sets backgroundColor to 'yellow'
```

**Usage:**

```html
<h5 class="card-title" appHighlight>{{p.name}}</h5>
```

### 5.3 `ScaleElement` Directive — Interactive with `@HostListener`

**File:** `directives/scale-element.ts` **Purpose:** Scale up a card when mouse enters, scale back on mouse leave.

```typescript
import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appScaleElement]',
})
export class ScaleElement {
  constructor(private el: ElementRef) {}

  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.transform = 'scale(1.2)';
    this.el.nativeElement.style.transition = 'all 0.5s ease-in-out';
  }

  @HostListener('mouseout') onMouseOut() {
    this.el.nativeElement.style.transform = 'scale(1)';
    this.el.nativeElement.style.transition = 'all 0.5s ease-in-out';
  }
}
```

**`@HostListener` Explained:**

```
@HostListener('eventName') methodName() { ... }
           ↑
  Listens for this DOM event on the HOST element
  (the element the directive is attached to)

Events used:
  'mouseenter' → fires when mouse cursor ENTERS the element
  'mouseout'   → fires when mouse cursor LEAVES the element

CSS Transform:
  scale(1.2) → 120% of original size
  scale(1)   → back to 100% (original)
  transition  → smooth animation over 0.5 seconds
```

**Usage:**

```html
<div class="card" appScaleElement>
  <!-- This card will zoom on hover -->
</div>
```

### 5.4 Directives Comparison

|Feature|`Highlight`|`ScaleElement`|
|---|---|---|
|Timing|Runs once on init|Runs on user events|
|DOM events|None|`mouseenter`, `mouseout`|
|Uses `@HostListener`|❌|✅|
|Effect|Static yellow BG|Dynamic hover scale|
|Type|Attribute Directive|Attribute Directive|

---

## 🔧 6. Pipes

> [!INFO] **Pipes** transform display values in templates. They use the `|` (pipe) symbol. They do NOT change the underlying data, only how it's displayed.

### 6.1 Pipe Syntax

```
{{ value | pipeName }}                  ← Basic
{{ value | pipeName : arg1 }}           ← With one argument
{{ value | pipeName : arg1 : arg2 }}    ← With multiple arguments
{{ value | pipe1 | pipe2 }}             ← Chained pipes
```

### 6.2 Built-in Angular Pipes (from `Test` component)

|Pipe|Input|Output|Example|
|---|---|---|---|
|`lowercase`|`"AHMED"`|`"ahmed"`|`{{ name \| lowercase }}`|
|`uppercase`|`"ahmed"`|`"AHMED"`|`{{ name \| uppercase }}`|
|`titlecase`|`"ahmed"`|`"Ahmed"`|`{{ name \| titlecase }}`|
|`json`|`{id:1, name:"sara"}`|`'{"id":1,"name":"sara"}'`|`{{ obj \| json }}`|
|`date`|`new Date()`|`"5/1/26, 3:00 PM"`|`{{ date \| date:'short' }}`|
|`currency`|`2000`|`"EGP 2,000.00"`|`{{ price \| currency:'EGP' }}`|

### 6.3 Custom Pipe: `StarPipe`

**File:** `pipes/star-pipe.ts` **Purpose:** Convert a numeric rating (e.g. `3`) into star emojis (`⭐⭐⭐☆☆`).

```typescript
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'star',  // ← Used as {{ value | star }}
})
export class StarPipe implements PipeTransform {
  transform(value: number, maxRating: number = 5) {
    if (value < 0) value = 0;            // ← Guard: no negative ratings
    if (maxRating > 5) maxRating = 5;    // ← Guard: max 5 stars

    let fullStar  = "⭐";
    let emptyStar = "☆";
    let full  = fullStar.repeat(Math.round(value));         // e.g. ⭐⭐⭐
    let empty = emptyStar.repeat(maxRating - Math.round(value)); // e.g. ☆☆

    return full + empty;
  }
}
```

**Step-by-step example:**

```
Input: rate=3, maxRating=7 (but capped to 5)

Step 1: value=3, maxRating=5 (capped)
Step 2: full  = "⭐".repeat(3)   → "⭐⭐⭐"
Step 3: empty = "☆".repeat(5-3) → "☆☆"
Step 4: return "⭐⭐⭐☆☆"
```

**Usage in template:**

```html
<p>{{p.rate | star :7 }}</p>
          ↑         ↑
        value    maxRating argument (gets capped to 5)
```

### 6.4 Custom Pipe: `TruncatePipe`

**File:** `pipes/truncate-pipe.ts` **Purpose:** Cut long text after a character limit and add `...`

```typescript
@Pipe({
  name: 'truncate',
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit: number) {
    return value.length < limit 
      ? value                          // ← Short enough: return as-is
      : value.slice(0, limit) + '...'; // ← Too long: cut + add ellipsis
  }
}
```

**Example:**

```
Input:  "Hello World, this is a very long sentence..."  (limit=11)
Output: "Hello World..."

Logic:
  value.length = 46  ← NOT less than 11
  value.slice(0, 11) = "Hello World"
  return "Hello World" + "..." = "Hello World..."
```

**Usage:**

```html
<p>{{ para | truncate: 2000 }}</p>
```

### 6.5 Creating a Custom Pipe — Steps

```
1. Create file: pipes/my-pipe.ts

2. Import and decorate:
   @Pipe({ name: 'myPipe' })

3. Implement PipeTransform:
   export class MyPipe implements PipeTransform {
     transform(value: any, ...args: any[]) {
       // transform and return new value
     }
   }

4. Import in component:
   @Component({
     imports: [MyPipe],
     ...
   })

5. Use in template:
   {{ someValue | myPipe }}
```

---

## 🏷️ 7. Models & Interfaces

**File:** `models/iproduct.ts`

```typescript
// Currently empty — defined in lecture as a starting point
export interface Iproduct {}
```

> [!NOTE] In the project, `Iproduct` is used as a type for the products signal but the interface body is empty (was left as an exercise). A complete version should look like:

```typescript
// What it SHOULD look like based on actual usage:
export interface Iproduct {
  id: number;
  name: string;
  price: number;
  rate: number;
  imgSrc: string;
}
```

**Why use interfaces?**

```
Without interface:               With interface:
  products = signal([            products = signal<Iproduct[]>([
    {id:1, name:"p1", ...}         {id:1, name:"p1", ...}
  ])                             ])
  
  // No type checking            // TypeScript checks every property!
  // Can add typos               // Typo 'nmae' → compile error ✅
```

---

## 📡 8. Signals

> [!INFO] **Signals** are Angular's modern reactive state system (introduced in Angular 16). They replace some uses of `RxJS` for simple state.

### 8.1 Basic Signal Usage

```typescript
import { signal } from '@angular/core';

// Create a signal
const title = signal('firstEcommerce');

// Read a signal (call it like a function!)
console.log(title()); // → 'firstEcommerce'

// Update a signal
title.set('newTitle');
title.update(current => current + '!');
```

### 8.2 Signals in This Project

```typescript
// In Products component
products = signal<Iproduct>([
  { id: 1, name: "prod1", price: 2000, rate: 3, imgSrc: 'a.jpg' },
  { id: 2, name: "prod2", price: 3000, rate: 4, imgSrc: 'b.jpg' },
  { id: 3, name: "prod3", price: 4000, rate: 5, imgSrc: 'c.jpg' },
]);
```

```html
<!-- In template, call the signal -->
@for (p of products(); track p.id) {
              ↑
         parentheses = calling the signal to get its value
}
```

### 8.3 Signal vs Regular Property

```
REGULAR PROPERTY             SIGNAL
─────────────────────────────────────────────────────
name = "Ahmed"               name = signal("Ahmed")
                             
Read:  this.name             Read:  this.name()
Write: this.name = "Ali"     Write: this.name.set("Ali")
                                    this.name.update(v => v + "!")
                             
Reactivity: Manual           Reactivity: Automatic ✨
Change Detection: Full tree  Change Detection: Targeted only
```

---

## 🚀 9. How the App Boots

```
1. index.html loads
   └── <app-root></app-root>   ← placeholder in HTML

2. main.ts runs
   └── bootstrapApplication(App, appConfig)
       ├── App = Root component
       └── appConfig = { providers: [provideRouter(routes)] }

3. Angular reads routes from app.routes.ts
   └── Sets up the router

4. Browser URL is '/'
   └── Matches path: ''
   └── Redirects to 'home' (pathMatch: 'full')

5. Home component renders inside <router-outlet>

6. Navbar is always visible (directly in app.html, outside outlet)
```

```typescript
// main.ts — The entry point
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

---

## 📝 10. Quick Reference Cheat Sheet

### Routing Cheat Sheet

```
Route Definition         Template Usage           When to Use
─────────────────────────────────────────────────────────────────────
path: 'products'         routerLink="products"    Simple navigation
path: 'item/:id'         [routerLink]="['/item', id]"  Dynamic param
path: '', redirectTo:    (automatic)               Default page
children: [...]          <router-outlet>           Nested views
loadComponent: ()=>      (automatic)               Lazy loading
path: '**'               (automatic, last!)        404 page
```

### Directive Cheat Sheet

```
Feature              Code
──────────────────────────────────────────────────
Access host element  constructor(private el: ElementRef)
Change style         el.nativeElement.style.color = 'red'
Listen to event      @HostListener('click') onClick() { ... }
```

### Pipe Cheat Sheet

```
Pipe          Usage                     Result
──────────────────────────────────────────────────────────────
lowercase     {{ "HELLO" | lowercase }} hello
uppercase     {{ "hello" | uppercase }} HELLO
titlecase     {{ "hello world" | titlecase }} Hello World
date          {{ date | date:'short' }} 5/1/26, 3:08 PM
currency      {{ 100 | currency:'EGP' }} EGP 100.00
json          {{ obj | json }}          {"id":1}
star (custom) {{ 3 | star :5 }}        ⭐⭐⭐☆☆
truncate      {{ text | truncate:10 }}  Hello Worl...
```

### Signal Cheat Sheet

```typescript
const count = signal(0);      // Create
count();                       // Read
count.set(5);                  // Set new value
count.update(v => v + 1);      // Update based on current
```

---

> [!SUCCESS] **Study Tip 🎯** The best way to learn this project is to follow this order:
> 
> 1. **Boot flow** → understand `main.ts` → `appConfig` → `routes`
> 2. **Router** → trace each URL to its component
> 3. **Products component** → it uses ALL the custom features at once
> 4. **Directives** → recreate `Highlight`, then `ScaleElement`
> 5. **Pipes** → recreate `TruncatePipe`, then `StarPipe`
> 6. **Route params** → trace the `/productDetails/:id` flow end-to-end

---

_Generated from: `firstEcommerce` Angular 21 lecture project_ _Tags: #angular #routing #directives #pipes #signals #standalone-components_