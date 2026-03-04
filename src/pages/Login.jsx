import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import api from "../services/api";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { Helmet } from "react-helmet";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password required"),
});

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const { saveUser } = useContext(AuthContext);
  const [errorMessage, setErrorMessage] = useState(false);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data) => {
    setIsLoading(true);

    api
      .post("/users/signin", data)
      .then((res) => {
        saveUser(res.data.data.token);
        console.log(res.data.data);
        navigate("/home");
      })
      .catch((err) => {
        setErrorMessage(err.response?.data.message);
        console.log(err.response?.data.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Login Page</title>
      </Helmet>
      <div
        className="d-flex justify-content-center align-items-center min-vh-100 px-3"
        style={{ backgroundColor: "#f4f4f5" }} 
      >
        <div
          className="card border-0 p-4 p-sm-5 bg-white"
          style={{
            width: "100%",
            maxWidth: "440px",
            borderRadius: "12px", 
            boxShadow:
              "0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01)",
          }}
        >
          <div className="text-center mb-4">
            <h2
              className="fw-bold mb-2"
              style={{
                color: "#0f172a",
                letterSpacing: "-0.025em",
                fontSize: "1.5rem",
              }}
            >
              Sign in to your account
            </h2>
            {errorMessage ? (
              <p className="text-danger mb-0" style={{ fontSize: "0.925rem" }}>
                {errorMessage}
              </p>
            ) : (
              <p className="text-muted mb-0" style={{ fontSize: "0.925rem" }}>
                Enter your details below to continue.
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-floating mb-3">
              <input
                type="email"
                className={`form-control rounded-3 ${
                  errors.email ? "is-invalid" : ""
                }`}
                id="floatingEmail"
                placeholder="name@example.com"
                {...register("email")}
                style={{
                  borderColor: errors.email ? "" : "#e2e8f0",
                  boxShadow: "none",
                }}
              />
              <label htmlFor="floatingEmail" className="text-muted">
                Email address
              </label>

              {errors.email && (
                <div
                  className="invalid-feedback fw-medium"
                  style={{ fontSize: "0.8rem" }}
                >
                  {errors.email.message}
                </div>
              )}
            </div>

            <div className="form-floating mb-4">
              <input
                type="password"
                className={`form-control rounded-3 ${
                  errors.password ? "is-invalid" : ""
                }`}
                id="floatingPassword"
                placeholder="Password"
                {...register("password")}
                style={{
                  borderColor: errors.password ? "" : "#e2e8f0",
                  boxShadow: "none",
                }}
              />
              <label htmlFor="floatingPassword" className="text-muted">
                Password
              </label>

              {errors.password && (
                <div
                  className="invalid-feedback fw-medium"
                  style={{ fontSize: "0.8rem" }}
                >
                  {errors.password.message}
                </div>
              )}
            </div>

            <div className="d-flex justify-content-between align-items-center mb-4">
              <a
                href="#"
                className="text-decoration-none fw-semibold"
                style={{ fontSize: "0.875rem", color: "#0f172a" }}
              >
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn w-100 rounded-3 py-2 mb-4 fw-semibold text-white d-flex justify-content-center align-items-center"
              style={{
                backgroundColor: isLoading ? "#334155" : "#0f172a",
                fontSize: "0.95rem",
                transition: "all 0.2s ease",
                border: "none",
                cursor: isLoading ? "not-allowed" : "pointer",
              }}
            >
              {isLoading ? (
                <>
                  <ClipLoader color="#ffffff" size={20} />
                </>
              ) : (
                "Sign In"
              )}
            </button>

            <div
              className="text-center text-muted"
              style={{ fontSize: "0.9rem" }}
            >
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-decoration-none fw-semibold"
                style={{ color: "#0f172a" }}
              >
                Create one now
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
