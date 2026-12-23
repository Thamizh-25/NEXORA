
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  User,
  UserPlus,
  LogIn
} from "lucide-react";

// Render backend URL
const API_BASE_URL = "https://nexora-backend-h3or.onrender.com";

function Login() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("login");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiMessage, setApiMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Switch between Login and Registration
  const switchTab = (tab) => {
    setActiveTab(tab);
    setErrors({});
    setApiMessage("");
    setMessageType("");

    setFormData({
      name: "",
      email: formData.email,
      password: "",
      confirmPassword: ""
    });

    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));

    setApiMessage("");
  };

  // Frontend validation
  const validateForm = () => {
    const newErrors = {};

    if (activeTab === "register" && !formData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (
      activeTab === "register" &&
      formData.name.trim().length > 50
    ) {
      newErrors.name = "Name cannot exceed 50 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters";
    }

    if (
      activeTab === "register" &&
      !formData.confirmPassword
    ) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (
      activeTab === "register" &&
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle Login and Registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    setApiMessage("");
    setMessageType("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      if (activeTab === "register") {

        // CREATE NEW ACCOUNT
        const response = await axios.post(
          `${API_BASE_URL}/api/register`,
          {
            name: formData.name.trim(),
            email: formData.email.trim(),
            password: formData.password
          }
        );

        if (response.data.success) {
          setMessageType("success");
          setApiMessage(response.data.message);

          // Switch to Login after successful registration
          setFormData({
            name: "",
            email: formData.email.trim(),
            password: "",
            confirmPassword: ""
          });

          setErrors({});
          setActiveTab("login");
          setRememberMe(false);
        }

      } else {

        // LOGIN EXISTING ACCOUNT
        const response = await axios.post(
          `${API_BASE_URL}/api/login`,
          {
            email: formData.email.trim(),
            password: formData.password
          }
        );

        if (response.data.success) {

          // Save authenticated user information
          sessionStorage.setItem(
            "nexoraUser",
            JSON.stringify(response.data.user)
          );

          // Display success message
          setMessageType("success");
          setApiMessage(response.data.message);

          // Navigate immediately to Dashboard
          navigate("/dashboard", { replace: true });
        }
      }

    } catch (error) {
      setMessageType("error");

      if (error.response) {
        setApiMessage(
          error.response.data.message ||
          "Something went wrong. Please try again."
        );
      } else {
        setApiMessage(
          "Unable to connect to the server. Please try again later."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-card">

      {/* CARD HEADER */}
      <div className="login-card-top">
        <div className="login-icon">
          <ShieldCheck size={25} />
        </div>

        <span className="secure-label">
          SECURE ACCESS
        </span>
      </div>

      {/* HEADING */}
      <div className="login-heading">
        <p className="welcome-text">
          {activeTab === "login" ? "WELCOME BACK" : "JOIN NEXORA"}
        </p>

        <h2>
          {activeTab === "login" ? (
            <>
              Sign in to your
              <br />
              <span>account.</span>
            </>
          ) : (
            <>
              Create your
              <br />
              <span>account.</span>
            </>
          )}
        </h2>

        <p className="login-description">
          {activeTab === "login"
            ? "Enter your credentials to access your NEXORA workspace."
            : "Join NEXORA and start your smarter digital experience."}
        </p>
      </div>

      {/* LOGIN / SIGNUP TABS */}
      <div className="auth-tabs">

        <button
          type="button"
          className={activeTab === "login" ? "auth-tab active" : "auth-tab"}
          onClick={() => switchTab("login")}
          disabled={loading}
        >
          <LogIn size={16} />
          Sign In
        </button>

        <button
          type="button"
          className={activeTab === "register" ? "auth-tab active" : "auth-tab"}
          onClick={() => switchTab("register")}
          disabled={loading}
        >
          <UserPlus size={16} />
          Create Account
        </button>

      </div>

      {/* AUTHENTICATION FORM */}
      <form onSubmit={handleSubmit} noValidate>

        {/* FULL NAME */}
        {activeTab === "register" && (
          <div className="form-group">
            <label htmlFor="name">FULL NAME</label>

            <div className={`input-wrapper ${errors.name ? "input-error" : ""}`}>
              <User size={19} className="input-icon" />

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                maxLength={50}
              />
            </div>

            {errors.name && (
              <p className="validation-error">
                <AlertCircle size={14} />
                {errors.name}
              </p>
            )}
          </div>
        )}

        {/* EMAIL */}
        <div className="form-group">
          <label htmlFor="email">EMAIL ADDRESS</label>

          <div className={`input-wrapper ${errors.email ? "input-error" : ""}`}>
            <Mail size={19} className="input-icon" />

            <input
              type="email"
              id="email"
              name="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          {errors.email && (
            <p className="validation-error">
              <AlertCircle size={14} />
              {errors.email}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="form-group">
          <label htmlFor="password">PASSWORD</label>

          <div className={`input-wrapper ${errors.password ? "input-error" : ""}`}>
            <Lock size={19} className="input-icon" />

            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              placeholder={
                activeTab === "register"
                  ? "Create a password"
                  : "Enter your password"
              }
              value={formData.password}
              onChange={handleChange}
              autoComplete={
                activeTab === "register"
                  ? "new-password"
                  : "current-password"
              }
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          {errors.password && (
            <p className="validation-error">
              <AlertCircle size={14} />
              {errors.password}
            </p>
          )}
        </div>

        {/* CONFIRM PASSWORD */}
        {activeTab === "register" && (
          <div className="form-group">
            <label htmlFor="confirmPassword">CONFIRM PASSWORD</label>

            <div className={`input-wrapper ${errors.confirmPassword ? "input-error" : ""}`}>
              <Lock size={19} className="input-icon" />

              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword
                  ? <EyeOff size={19} />
                  : <Eye size={19} />}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className="validation-error">
                <AlertCircle size={14} />
                {errors.confirmPassword}
              </p>
            )}
          </div>
        )}

        {/* LOGIN OPTIONS */}
        {activeTab === "login" && (
          <div className="form-options">

            <label className="remember-option">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />

              <span>Remember me</span>
            </label>

            <span className="forgot-password">
              Forgot password?
            </span>

          </div>
        )}

        {/* REGISTRATION INFORMATION */}
        {activeTab === "register" && (
          <p className="registration-note">
            By creating an account, you agree to our terms and privacy policy.
          </p>
        )}

        {/* API RESPONSE */}
        {apiMessage && (
          <div className={`api-message ${messageType}`}>
            {messageType === "success" ? (
              <CheckCircle2 size={18} />
            ) : (
              <AlertCircle size={18} />
            )}

            <span>{apiMessage}</span>
          </div>
        )}

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="login-button"
          disabled={loading}
        >
          <span>
            {loading
              ? "Please wait..."
              : activeTab === "login"
                ? "Sign In"
                : "Create Account"}
          </span>

          {!loading && <ArrowRight size={19} />}

          {loading && <span className="loading-spinner"></span>}
        </button>

      </form>

      {/* DIVIDER */}
      <div className="login-divider">
        <span></span>
        <p>YOUR SECURITY MATTERS</p>
        <span></span>
      </div>

      <p className="login-footer">
        Protected by NEXORA secure access
      </p>

    </div>
  );
}

export default Login;
