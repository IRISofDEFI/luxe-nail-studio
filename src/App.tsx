import { lazy, Suspense } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";

// Customers never download the dashboard.
const Admin = lazy(() => import("./pages/Admin"));

const NotFound = () => (
  <main className="grid min-h-dvh place-content-center justify-items-center gap-6 p-6 text-center">
    <h1 className="heading">This page doesn&rsquo;t exist</h1>
    <Link to="/" className="btn">
      Go to the studio
    </Link>
  </main>
);

const App = () => (
  <BrowserRouter>
    <Suspense fallback={<p className="p-8">Opening…</p>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;
