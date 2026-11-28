import "./DoctorCard.scss";

export function CardContainers({ children, className = "" }) {
  return <div className={`cardContainer ${className}`}>{children}</div>;
}

export function Cards({ children, className = "" }) {
  return <div className={`card ${className}`}>{children}</div>;
}
