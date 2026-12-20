import { Link, NavLink } from "react-router-dom";
import { MainMenuRootList } from "@/shared/mobile-menu/MobileMenuCloneContext";

const MENU_LINKS = [
  { to: "/index-3", label: "Home" },
  { to: "/archive-4", label: "Blog" },
  { to: "/contact-2", label: "Contact" },
];

export default function Header3() {
  return (
    <header>
      <div className="at-header-area at-header-spacing header-transparent">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-3 col-6">
              <div className="at-header-logo">
                <Link to="/index-3" className="text-decoration-none d-inline-flex align-items-center">
                  <h6 className="fw-700 fz-24 mb-0">Hashmat Raza</h6>
                </Link>
              </div>
            </div>
            <div className="col-xl-6 col-6 ms-auto">
              <div className="at-main-menu d-none d-xl-inline-flex justify-content-end w-100">
                <nav className="at-mobile-menu-active">
                  <MainMenuRootList>
                    {MENU_LINKS.map(({ to, label }) => (
                      <li key={label}>
                        <NavLink to={to} className={({ isActive }) => (isActive ? "active" : undefined)}>
                          <span className="at-link-swap">
                            <span className="text-1">{label}</span>
                            <span className="text-2">{label}</span>
                          </span>
                        </NavLink>
                      </li>
                    ))}
                  </MainMenuRootList>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
