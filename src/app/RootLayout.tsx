import { Outlet, ScrollRestoration } from "react-router";

export const RootLayout = () => (
  <div className="app">
    <Outlet />
    <ScrollRestoration />
  </div>
);
