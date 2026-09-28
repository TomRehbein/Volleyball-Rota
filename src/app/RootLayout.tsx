import { Outlet, ScrollRestoration } from "react-router";

export const RootLayout = () => (
  <div className="app">
    <Outlet />
    <footer className="app__footer">© 2025 Volleyball Rota</footer>
    <ScrollRestoration />
  </div>
);
