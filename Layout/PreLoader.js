"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const PreLoader = () => {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  // Pas de préchargeur de marque dans le back-office
  if (pathname.startsWith("/admin")) return null;

  return (
    <div
      className="preloader"
      style={{ display: isLoading ? "block" : "none" }}
    >
      <div className="preloader__image" />
    </div>
  );
};
export default PreLoader;
