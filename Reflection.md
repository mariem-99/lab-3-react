# Reflection — Lab 3

## 1. Hooks

**Why does useEffect sometimes cause infinite loops?** 
Because when you update state inside useEffect and that state is in the dependency array, it triggers a re-render, which runs the effect again, which updates state again — forever. Classic example is putting data in the deps array after setData(data).
How do dependency arrays help?
They tell React when to re-run the effect. [] = once on mount. [userId] = only when userId changes. No array = every render. They give you control over the effect's lifecycle.

## 1. Context
**How did Context simplify passing auth/theme data?**
Without Context you'd pass user, login, logout, theme, toggleTheme as props through every component even ones that don't need them, just to pass them down. Context lets any component grab what it needs directly with useContext.
What are the downsides of using Context everywhere?
Every time the context value changes, every component consuming it re-renders — even if it only uses one small part of the value. It also makes components harder to reuse outside the app since they depend on a specific context being present.

## 3. Routing
**How does React Router differ from traditional multi-page apps?**
Traditional apps make a full HTTP request to the server on every page change — the browser reloads completely. React Router intercepts navigation, swaps components in the DOM, and never reloads the page. The URL changes but it's all client-side.
How does useNavigate change control flow?
Instead of the user clicking a link, you redirect programmatically from inside a function — like after a login succeeds. You control when and where the user goes based on logic, not just a static href.

## 4. Custom Hooks
**How did useFetch reduce duplication?**
Without it, every component that fetches data would repeat the same useState for loading/error/data, the same useEffect, the same try/catch pattern. useFetch wraps all of that once and any component just calls const { data, loading, error } = useFetch(url).
Where else could you use useDocumentTitle?
Any page that needs a dynamic title — like a post detail page showing the post title, a user profile showing the user's name, an e-commerce product page showing the product name.

