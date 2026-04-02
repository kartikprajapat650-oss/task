import React, { useEffect, useMemo, useState } from "react";
import StatCard from "../components/StatCard";
import { categoryService } from "../services/categoryService";
import { productService } from "../services/productService";
import { useCart } from "../hooks/useCart";

export default function Dashboard() {
  const { cartCount, syncCart } = useCart();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    Promise.all([
      productService.getAll(),
      categoryService.getAll(),
      syncCart(),
    ]).then(([productData, categoryData]) => {
      setProducts(productData);
      setCategories(categoryData);
    });
  }, []);

  const stats = useMemo(
    () => [
      { title: "Total Products", value: products.length },
      { title: "Total Categories", value: categories.length },
      { title: "Cart Items", value: cartCount },
    ],
    [products.length, categories.length, cartCount]
  );

  return (
    <div className="app-shell">
        
        {/* Header */}
        <div className="page-header">
          <div>
            <h2 className="page-title">Dashboard 🚀</h2>
            <p className="page-subtitle">
              Simple overview of your store data.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-row">
          {stats.map((stat) => (
            <div className="stat-wrapper" key={stat.title}>
              <StatCard {...stat} />
            </div>
          ))}
        </div>

        {/* Internal CSS */}
        <style>{`
          .app-shell {
            padding: 20px;
            min-height: 100vh;
            background: #f8fafc;
          }

          .page-header {
            margin-bottom: 20px;
          }

          .page-title {
            font-size: 28px;
            font-weight: bold;
            color: #1e293b;
          }

          .page-subtitle {
            color: #64748b;
          }

          /* Stat hover effect */
          .stats-row {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 18px;
            flex-wrap: wrap;
            margin-bottom: 20px;
          }

          .stat-wrapper {
            min-width: 220px;
            max-width: 280px;
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 18px;
            min-height: 120px;
          }

          .stat-title {
            font-size: 14px;
            text-transform: uppercase;
            color: #475569;
            margin-bottom: 8px;
          }

          .stat-value {
            font-size: 32px;
            font-weight: 700;
            color: #0f172a;
          }

        `}</style>
      </div>
  );
}