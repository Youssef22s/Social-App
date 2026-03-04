import React from "react";

export default function Button({
  children,
  onClick,
  variant = "primary",
  size = "sm",
  className = "",
  disabled,
  ...props
}) {
  const sizeClasses = {
    sm: "btn-sm py-1 px-3 fs-7",
    md: "btn-md py-2 px-4",
    lg: "btn-lg py-2 px-5 fs-5",
  };

  const variantClasses = {
    primary: "btn-modern-primary",
    secondary: "btn-modern-secondary",
    danger: "btn-modern-danger",
    light: "btn-modern-light",
    ghost: "btn-modern-ghost",
    outline: "btn-outline-primary-modern",
  };

  const baseClass = "btn d-inline-flex align-items-center rounded-3 justify-content-center gap-2 fw-bold";
  const selectedSize = sizeClasses[size] || sizeClasses.sm;
  const selectedVariant = variantClasses[variant] || variantClasses.primary;

  return (
    <>
      <button
        className={`${baseClass} ${selectedSize} ${selectedVariant} ${className} ${disabled ? 'opacity-50' : ''}`}
        onClick={onClick}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>

      <style>{`
        .btn-modern-primary {
          background-color: #0095f6;
          border: none;
          color: white;
        }
        .btn-modern-primary:hover {
          background-color: #1877f2;
          color: white;
          
        }

        .btn-modern-secondary {
          background-color: #efefef;
          border: none;
          color: #262626;
        }
        .btn-modern-secondary:hover {
          background-color: #dbdbdb;
          color: #262626;
        }

        .btn-modern-ghost {
          background: transparent;
          border: none;
          color: inherit;
        }
        .btn-modern-ghost:hover {
          background-color: rgba(0, 0, 0, 0.05);
          color: inherit;
        }

        .btn-modern-danger {
          background-color: rgba(255, 48, 64, 0.1);
          border: none;
          color: #ff3040;
        }
        .btn-modern-danger:hover {
          background-color: #ff3040;
          color: white;
        }

        .btn {
          border-radius: 8px !important;
          letter-spacing: 0.3px;
        }
        .btn:active {
          transform: scale(0.96) !important;
        }
        .fs-7 { font-size: 0.85rem; }
      `}</style>
    </>
  );
}