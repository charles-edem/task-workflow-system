import "./Login.css";

export default function LoginPage({ setRole }) {
  return (
      <div className="page">
          <div className="login-card">
              <div className="brand">
                  <h1>LOCUS</h1>
              </div>
              <div className="role-section">
                  <div className="btn">
                      <button
                          className="role-card admin"
                          onClick={() => setRole("admin")}
                      >
                          <div className="role-title">
                              Administrator
                          </div>
                      </button>

                      <button
                          className="role-card employee"
                          onClick={() => setRole("employee")}
                      >
                          <div className="role-title">
                              Employee
                          </div>
                      </button>
                  </div>
              </div>
          </div>
    </div>
  );
}