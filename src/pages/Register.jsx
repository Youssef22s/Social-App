import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet";

const schema = z
  .object({
    name: z.string().min(3, "Name is required"),
    username: z.string().min(3, "Username is required"),
    email: z.string().email("Invalid email"),
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    gender: z.enum(["male", "female"], {
      errorMap: () => ({ message: "Select gender" }),
    }),
    password: z
      .string()
      .regex(
        /^(?=.*[A-Z])(?=.*[@$!%*?&]).{6,}$/,
        "Password must contain capital letter & special char"
      ),
    rePassword: z.string(),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

export default function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      await api.post("/users/signup", data);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Register Page</title>
      </Helmet>
      <div
        className="d-flex justify-content-center align-items-center min-vh-100 px-3 py-5"
        style={{ backgroundColor: "#f4f4f5" }}
      >
        <div
          className="card border-0 p-4 p-sm-5 bg-white"
          style={{
            width: "100%",
            maxWidth: "550px",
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
              Create an account
            </h2>
            <p className="text-muted mb-0" style={{ fontSize: "0.925rem" }}>
              Enter your details below to get started.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row g-3 mb-3">
              <div className="col-12 col-md-6">
                <div className="form-floating">
                  <input
                    type="text"
                    className={`form-control rounded-3 ${
                      errors.name ? "is-invalid" : ""
                    }`}
                    id="floatingName"
                    placeholder="Full Name"
                    {...register("name")}
                    style={{
                      borderColor: errors.name ? "" : "#e2e8f0",
                      boxShadow: "none",
                    }}
                  />
                  <label htmlFor="floatingName" className="text-muted">
                    Full Name
                  </label>
                  {errors.name && (
                    <div
                      className="invalid-feedback fw-medium"
                      style={{ fontSize: "0.8rem" }}
                    >
                      {errors.name.message}
                    </div>
                  )}
                </div>
              </div>

              <div className="col-12 col-md-6">
                <div className="form-floating">
                  <input
                    type="text"
                    className={`form-control rounded-3 ${
                      errors.username ? "is-invalid" : ""
                    }`}
                    id="floatingUsername"
                    placeholder="Username"
                    {...register("username")}
                    style={{
                      borderColor: errors.username ? "" : "#e2e8f0",
                      boxShadow: "none",
                    }}
                  />
                  <label htmlFor="floatingUsername" className="text-muted">
                    Username
                  </label>
                  {errors.username && (
                    <div
                      className="invalid-feedback fw-medium"
                      style={{ fontSize: "0.8rem" }}
                    >
                      {errors.username.message}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="form-floating mb-3">
              <input
                type="email"
                className={`form-control rounded-3 ${
                  errors.email ? "is-invalid" : ""
                }`}
                id="floatingEmailReg"
                placeholder="name@example.com"
                {...register("email")}
                style={{
                  borderColor: errors.email ? "" : "#e2e8f0",
                  boxShadow: "none",
                }}
              />
              <label htmlFor="floatingEmailReg" className="text-muted">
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

            <div className="row g-3 mb-3">
              <div className="col-12 col-md-6">
                <div className="form-floating">
                  <input
                    type="date"
                    className={`form-control rounded-3 ${
                      errors.dateOfBirth ? "is-invalid" : ""
                    }`}
                    id="floatingDob"
                    {...register("dateOfBirth")}
                    style={{
                      borderColor: errors.dateOfBirth ? "" : "#e2e8f0",
                      boxShadow: "none",
                    }}
                  />
                  <label htmlFor="floatingDob" className="text-muted">
                    Date of Birth
                  </label>
                  {errors.dateOfBirth && (
                    <div
                      className="invalid-feedback fw-medium"
                      style={{ fontSize: "0.8rem" }}
                    >
                      {errors.dateOfBirth.message}
                    </div>
                  )}
                </div>
              </div>

              <div className="col-12 col-md-6">
                <div className="form-floating">
                  <select
                    className={`form-select rounded-3 ${
                      errors.gender ? "is-invalid" : ""
                    }`}
                    id="floatingGender"
                    {...register("gender")}
                    style={{
                      borderColor: errors.gender ? "" : "#e2e8f0",
                      boxShadow: "none",
                      cursor: "pointer",
                    }}
                  >
                    <option value="" disabled>
                      Select Gender
                    </option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                  <label htmlFor="floatingGender" className="text-muted">
                    Gender
                  </label>
                  {errors.gender && (
                    <div
                      className="invalid-feedback fw-medium"
                      style={{ fontSize: "0.8rem" }}
                    >
                      {errors.gender.message}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-12 col-md-6">
                <div className="form-floating">
                  <input
                    type="password"
                    className={`form-control rounded-3 ${
                      errors.password ? "is-invalid" : ""
                    }`}
                    id="floatingPassReg"
                    placeholder="Password"
                    {...register("password")}
                    style={{
                      borderColor: errors.password ? "" : "#e2e8f0",
                      boxShadow: "none",
                    }}
                  />
                  <label htmlFor="floatingPassReg" className="text-muted">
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
              </div>

              <div className="col-12 col-md-6">
                <div className="form-floating">
                  <input
                    type="password"
                    className={`form-control rounded-3 ${
                      errors.rePassword ? "is-invalid" : ""
                    }`}
                    id="floatingRePass"
                    placeholder="Confirm Password"
                    {...register("rePassword")}
                    style={{
                      borderColor: errors.rePassword ? "" : "#e2e8f0",
                      boxShadow: "none",
                    }}
                  />
                  <label htmlFor="floatingRePass" className="text-muted">
                    Confirm Password
                  </label>
                  {errors.rePassword && (
                    <div
                      className="invalid-feedback fw-medium"
                      style={{ fontSize: "0.8rem" }}
                    >
                      {errors.rePassword.message}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="btn w-100 rounded-3 py-2 mb-4 fw-semibold text-white d-flex justify-content-center align-items-center"
              style={{
                backgroundColor: "#0f172a",
                fontSize: "0.95rem",
                transition: "all 0.2s ease",
                border: "none",
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "#1e293b";
                e.target.style.transform = "translateY(-1px)";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "#0f172a";
                e.target.style.transform = "translateY(0)";
              }}
            >
              Create Account
            </button>

            <div
              className="text-center text-muted"
              style={{ fontSize: "0.9rem" }}
            >
              Already have an account?{" "}
              <Link
                to="/"
                className="text-decoration-none fw-semibold"
                style={{ color: "#0f172a" }}
              >
                Sign in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
