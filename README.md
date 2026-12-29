# Case Study No. 54 – JSXConvert

**Title:** JSXConvert – Converting a Static HTML Pricing Section into JSX  
**Subject:** Full Stack Development – I  
**Topic:** JSX syntax rules, `className` and `htmlFor`, style objects, self-closing tags, and fragments.

## 1. Background / Scenario
A software company is moving its marketing website from static HTML to React. This project converts a pricing section into valid JSX and renders three pricing plans from JavaScript data.

## 2. How to run the project
1. Install Node.js (LTS) if it is not already installed.
2. Open this project folder in VS Code.
3. Open Terminal in VS Code.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

To check the production build, run `npm run build`.

## 3. JSX rules applied

| Original HTML | Correct JSX | Rule |
|---|---|---|
| `class="card"` | `className="card"` | JSX uses `className` for CSS classes. |
| `for="seats"` | `htmlFor="seats"` | JSX uses `htmlFor` to connect a label to an input. |
| `style="border: 2px solid teal"` | `style={{ border: '2px solid teal' }}` | JSX style is a JavaScript object; CSS properties use camelCase where needed. |
| `<img ...>` | `<img ... />` | JSX elements must be closed. |
| `onclick="buy()"` | `onClick={handleBuy}` | React event names are camelCase and receive a function. |
| `value="5"` on a React input | `defaultValue="5"` or controlled `value` with `onChange` | Avoids the read-only input warning. This project uses controlled state. |
| Multiple root elements | `<>...</>` | A Fragment groups siblings without an extra DOM wrapper. |

## 4. Tasks / Questions

### Task 1 – Errors in the original code
- `class` should be `className`.
- `for` should be `htmlFor`.
- The string value of `style` should be a JavaScript object.
- `<img>` must be self-closed in JSX.
- `onclick` should be `onClick` and receive a function reference.
- An input with `value` needs `onChange`, or should use `defaultValue`.
- The component must return one root element (a Fragment is used here).

### Task 2 – Corrected Pricing component
The corrected implementation is in `src/App.jsx`. It uses reusable `PricingCard` components and valid JSX syntax.

### Task 3 – Render plans using map()
The `plans` JavaScript array contains Basic, Pro, and Team plan objects. `plans.map()` creates one `PricingCard` for each plan. Each rendered card receives a stable `key` using `plan.id`.

### Task 4 – What does JSX compile into?
JSX is syntax used by React developers. A tool such as Babel (or the build tool's JSX transform) transforms JSX into JavaScript calls that create React elements. For example:

```jsx
<h1 className="title">Choose a plan</h1>
```

is transformed conceptually into:

```js
jsx('h1', { className: 'title', children: 'Choose a plan' });
```

The exact generated helper code can vary with the transform version. JSX itself is not directly understood by the browser.

## 5. Analytical Questions

**Q1. Why must a component return a single root element, and how do fragments solve this?**  
JSX expressions need one outer root. A Fragment (`<>...</>`) groups multiple sibling elements without adding an unnecessary HTML element to the page.

**Q2. Why does JSX use `className` and `htmlFor` instead of `class` and `for`?**  
JSX uses JavaScript-friendly property names. `className` sets the CSS class, while `htmlFor` connects a label to a form control.

**Q3. What is the difference between `onClick={buy}` and `onclick="buy()"`?**  
`onClick={buy}` passes a JavaScript function to React, which calls it when the user clicks. `onclick="buy()"` is the HTML string-based event-handler style and is not the correct React JSX pattern.

## 6. Technical Information
- React
- JavaScript (ES6+)
- JSX
- CSS
- Vite development server

## 7. Outcome
The static pricing section has been converted into a working React interface with three pricing cards generated from an array. JSX syntax is valid, the seat input is controlled with React state, and each plan has a working button.

## 8. Screenshots
Add your own screenshots in this folder before submission:
- `screenshots/working-pricing-page.png` – screenshot of the running React page.
- `screenshots/original-html-section.png` – screenshot of the original HTML pricing section from the case study.

## 9. GitHub submission
Create a public GitHub repository named `CaseStudy-54-JSXConvert`, upload the project files, and add the repository URL to LISA as instructed by your faculty.
