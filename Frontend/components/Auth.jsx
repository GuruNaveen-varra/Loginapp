import { useState } from "react";
import "../Styles/Auth.css";

function Auth() {
  const [mode, setMode] = useState("login"); // login | signup | forgot
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);

  // handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let url = "";
      let options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      };

      // 🔐 LOGIN
      if (mode === "login") {
        url = "http://localhost:8000/login";
      }

      // 📝 SIGNUP
      if (mode === "signup") {
        url = "http://localhost:8000/signup";
      }

      // 🔄 FORGOT PASSWORD (protected)
      if (mode === "forgot") {
        url = "http://localhost:8000/passwordupdate";

        const token = localStorage.getItem("token");

        options.headers["Authorization"] = `Bearer ${token}`; // 🔥 important
      }

      const res = await fetch(url, options);
      const data = await res.json();

      if (res.ok) {
        alert(`${mode} successful ✅`);

        // 🔥 store token after login
        if (mode === "login") {
          localStorage.setItem("token", data.token);
        }

        setForm({});

        if (mode === "signup") {
          setMode("login");
        }
      } else {
        alert(data.message || "Something went wrong ❌");
      }
    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2 className="auth-title">
          {mode === "login" && "Login"}
          {mode === "signup" && "Create Account"}
          {mode === "forgot" && "Reset Password"}
        </h2>

        <form onSubmit={handleSubmit}>
          {/* SIGNUP FIELDS */}
          {mode === "signup" && (
            <>
              <div className="input-group">
                <input
                  type="text"
                  name="username"
                  placeholder="Username"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <input
                  type="text"
                  name="phoneNumber"
                  placeholder="Phone Number"
                  onChange={handleChange}
                  required
                />
              </div>
            </>
          )}

          {/* LOGIN + FORGOT IDENTIFIER */}
          {(mode === "login" || mode === "forgot") && (
            <div className="input-group">
              <input
                type="text"
                name="identifier"
                placeholder="Email or Username"
                onChange={handleChange}
                required
              />
            </div>
          )}

          {/* EMAIL ONLY FOR SIGNUP */}
          {mode === "signup" && (
            <div className="input-group">
              <input
                type="email"
                name="emailId"
                placeholder="Email"
                onChange={handleChange}
                required
              />
            </div>
          )}

          {/* PASSWORD (login + signup) */}
          {(mode === "login" || mode === "signup") && (
            <div className="input-group">
              <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
                required
              />
            </div>
          )}

          {/* NEW PASSWORD (forgot) */}
          {mode === "forgot" && (
            <div className="input-group">
              <input
                type="password"
                name="newPassword"
                placeholder="New Password"
                onChange={handleChange}
                required
              />
            </div>
          )}

          {/* BUTTON */}
          <button className="auth-btn" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Login"
                : mode === "signup"
                  ? "Sign Up"
                  : "Update Password"}
          </button>
        </form>

        {/* SWITCH LINKS */}
        <div className="switch-text">
          {mode === "login" && (
            <>
              Don’t have an account?{" "}
              <span onClick={() => setMode("signup")}>Sign Up</span>
              <br />
              <span onClick={() => setMode("forgot")}>Forgot Password?</span>
            </>
          )}

          {mode === "signup" && (
            <>
              Already have an account?{" "}
              <span onClick={() => setMode("login")}>Login</span>
            </>
          )}

          {mode === "forgot" && (
            <>
              Back to <span onClick={() => setMode("login")}>Login</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Auth;
