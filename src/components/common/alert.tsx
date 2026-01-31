import { useState } from "react";

export interface AlertProps {
  type?: "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark";
  message: string;
  dismissible?: boolean;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({
  type = "primary",
  message,
  dismissible = true,
  onClose,
}) => {
  const [visible, setVisible] = useState(true);

  const handleClose = () => {
    setVisible(false);
    if (onClose) onClose();
  };

  if (!visible) return null;

  return (
    <div
      className={`alert alert-${type} ${dismissible ? "alert-dismissible fade show" : ""}`}
      role="alert"
    >
      {message}
      {dismissible && (
        <button
          type="button"
          className="btn-close"
          aria-label="Close"
          onClick={handleClose}
        ></button>
      )}
    </div>
  );
};

export default Alert;