import { useEffect, useState } from "react";
import "./skeleton.css";

export default function Example() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 9000);
  }, []);

  if (loading) return <Skeleton />;

  return (
    <div className="card">
      <h2>John Doe</h2>
      <p>john@example.com</p>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="card">
      <div className="skeleton title"></div>
      <div className="skeleton line"></div>
      <div className="skeleton line"></div>
    </div>
  );
}
