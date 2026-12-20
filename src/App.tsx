import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Home3Page from "@/pages/Home3Page";
import PortfolioDetails2Page from "@/pages/PortfolioDetails2Page";
import ProjectsPage from "@/pages/ProjectsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout headerStyle={3} footerStyle={3} />}>
        <Route path="/" element={<Home3Page />} />
        <Route path="/index-3" element={<Home3Page />} />
        <Route path="/index-3-dark" element={<Home3Page />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/portfolio-details-2" element={<PortfolioDetails2Page />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
