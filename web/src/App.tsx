import { Route, Routes } from "react-router";
import { Layout } from "./components/Layout";
import { NotFoundPage } from "./pages/Misc";
import { routes } from "./routes";

export default function App() {
  return (
    <Layout>
      <Routes>
        {routes.map((r) => (
          <Route key={r.url} path={r.url} element={r.element} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
