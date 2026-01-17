"use client";

import { useEffect, useState } from "react";
import api from "../../components/lib/axios";
import { clearAccessToken } from "../../components/lib/token";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("web/products/");
        setProducts(res.data);
      } catch (err) {
        setError("Failed to fetch....");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  const logout = async () => {
    await api.post("register/logout/");
    clearAccessToken();
    router.push("/login");
  };
  if (loading) return <p>Loading.....</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
        <div className="grid grid-cols-5">
      {products.map((product) => (
        <div className="bg-gray-200 text-red-500" key={product.id}>
          <p>{product.title}</p>
          <p>{product.price}</p>
        </div>
      ))}
      
    </div>
    <button onClick={logout} className="p-2 bg-red-600">Logout</button>
    </div>
  );
}
