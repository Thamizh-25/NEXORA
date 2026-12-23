
import { useNavigate } from "react-router-dom";
import {
  Zap,
  LogOut,
  ShieldCheck,
  LayoutDashboard,
  Activity,
  ArrowUpRight
} from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    sessionStorage.getItem("nexoraUser") || "{}"
  );

  const handleLogout = () => {
    sessionStorage.removeItem("nexoraUser");
    navigate("/", { replace: true });
  };

  return (
    <main className="dashboard-page">

      <nav className="dashboard-navbar">
        <div className="brand">
          <div className="brand-symbol">
            <Zap size={23} fill="currentColor" />
          </div>

          <span>NEXORA<span className="brand-dot">.</span></span>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={17} />
          Logout
        </button>
      </nav>

      <section className="dashboard-content">

        <div className="dashboard-welcome">
          <span className="dashboard-tag">
            <ShieldCheck size={15} />
            AUTHENTICATION SUCCESSFUL
          </span>

          <h1>
            Welcome to NEXORA,
            <br />
            <span>{user.name || "User"}.</span>
          </h1>

          <p>
            You've successfully signed in. Your digital workspace
            is ready.
          </p>
        </div>

        <div className="dashboard-grid">

          <div className="dashboard-card">
            <div className="dashboard-card-icon">
              <LayoutDashboard size={23} />
            </div>

            <h3>Your Workspace</h3>

            <p>
              Your NEXORA dashboard is ready for exploration.
            </p>

            <span className="card-status">
              ACTIVE <ArrowUpRight size={14} />
            </span>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-icon red-dashboard-icon">
              <Activity size={23} />
            </div>

            <h3>System Status</h3>

            <p>
              Your session has been successfully authenticated.
            </p>

            <span className="card-status">
              OPERATIONAL <ArrowUpRight size={14} />
            </span>
          </div>

        </div>

        <div className="profile-panel">
          <div>
            <span className="profile-label">SIGNED IN AS</span>
            <h3>{user.name || "User"}</h3>
            <p>{user.email || "No email available"}</p>
          </div>

          <div className="profile-avatar">
            {(user.name || "U").charAt(0).toUpperCase()}
          </div>
        </div>

        <p className="dashboard-footer">
          © 2026 NEXORA. Designed for a smarter digital experience.
        </p>

      </section>

    </main>
  );
}

export default Dashboard;
