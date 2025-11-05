import { useMemo } from 'react';
import { MOCK_PRODUCTS } from '../data/mockProducts';
import { Package, TrendingUp, AlertTriangle, Grid3x3, Sparkles } from 'lucide-react';
import type { DashboardStats } from '../types';

export function Dashboard() {
  const stats: DashboardStats = useMemo(() => {
    const totalProducts = MOCK_PRODUCTS.length;
    const totalValue = MOCK_PRODUCTS.reduce(
      (sum, product) => sum + product.quantity * product.price,
      0
    );
    const lowStock = MOCK_PRODUCTS.filter(
      (product) => product.quantity < 50
    ).length;
    const categories = new Set(MOCK_PRODUCTS.map((p) => p.category)).size;

    return { totalProducts, totalValue, lowStock, categories };
  }, []);

  const categoryData = useMemo(() => {
    const categoryMap = new Map<string, { count: number; value: number }>();
    MOCK_PRODUCTS.forEach((product) => {
      const existing = categoryMap.get(product.category) || {
        count: 0,
        value: 0,
      };
      categoryMap.set(product.category, {
        count: existing.count + 1,
        value: existing.value + product.quantity * product.price,
      });
    });
    return Array.from(categoryMap.entries())
      .map(([category, data]) => ({ category, ...data }))
      .sort((a, b) => b.value - a.value);
  }, []);

  const lowStockProducts = useMemo(
    () => MOCK_PRODUCTS.filter((p) => p.quantity < 50).sort((a, b) => a.quantity - b.quantity),
    []
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            Dashboard ✨
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Your commodities at a glance • Real-time insights
          </p>
        </div>
        <Sparkles className="w-8 h-8 text-purple-500 animate-pulse" />
      </div>

      {/* Stats Grid - Modern & Vibrant */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Products Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <Package className="w-8 h-8" />
              <span className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full">Live</span>
            </div>
            <p className="text-sm font-medium opacity-90 mb-1">Total Products</p>
            <p className="text-4xl font-bold">{stats.totalProducts}</p>
            <p className="text-xs mt-2 opacity-75">Active inventory items</p>
          </div>
        </div>

        {/* Total Value Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-green-500 via-emerald-600 to-teal-600 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all duration-300">
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full -ml-16 -mb-16"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <TrendingUp className="w-8 h-8" />
              <span className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full">+12%</span>
            </div>
            <p className="text-sm font-medium opacity-90 mb-1">Total Value</p>
            <p className="text-3xl font-bold">₹{stats.totalValue.toLocaleString()}</p>
            <p className="text-xs mt-2 opacity-75">Current inventory worth</p>
          </div>
        </div>

        {/* Low Stock Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all duration-300">
          <div className="absolute top-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mt-12"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <AlertTriangle className="w-8 h-8 animate-pulse" />
              <span className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full">Alert</span>
            </div>
            <p className="text-sm font-medium opacity-90 mb-1">Low Stock</p>
            <p className="text-4xl font-bold">{stats.lowStock}</p>
            <p className="text-xs mt-2 opacity-75">Items need restock</p>
          </div>
        </div>

        {/* Categories Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all duration-300">
          <div className="absolute bottom-0 right-0 w-28 h-28 bg-white opacity-10 rounded-full -mr-14 -mb-14"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <Grid3x3 className="w-8 h-8" />
              <span className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full">Active</span>
            </div>
            <p className="text-sm font-medium opacity-90 mb-1">Categories</p>
            <p className="text-4xl font-bold">{stats.categories}</p>
            <p className="text-xs mt-2 opacity-75">Product categories</p>
          </div>
        </div>
      </div>

      {/* Category Breakdown - Chart Style */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700">
        <div className="px-6 py-5 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Category Performance
            </span>
            <span className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full">Live Data</span>
          </h2>
        </div>
        <div className="p-6">
          <div className="space-y-5">
            {categoryData.map(({ category, count, value }, index) => {
              const colors = [
                'from-blue-500 to-cyan-500',
                'from-purple-500 to-pink-500',
                'from-green-500 to-emerald-500',
                'from-orange-500 to-red-500',
                'from-yellow-500 to-orange-500',
                'from-indigo-500 to-purple-500',
              ];
              const percentage = ((value / stats.totalValue) * 100).toFixed(1);
              return (
                <div key={category} className="group">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${colors[index % colors.length]}`}></div>
                      <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {category}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                        {count} items
                      </span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        ₹{value.toLocaleString()}
                      </span>
                      <span className="text-xs font-medium text-purple-600 dark:text-purple-400">
                        {percentage}%
                      </span>
                    </div>
                  </div>
                  <div className="relative w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-3 rounded-full bg-gradient-to-r ${colors[index % colors.length]} transition-all duration-1000 ease-out shadow-lg`}
                      style={{
                        width: `${percentage}%`,
                      }}
                    >
                      <div className="h-full w-full bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Low Stock Alert - Modern Alert Style */}
      {lowStockProducts.length > 0 && (
        <div className="bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-800 rounded-2xl shadow-lg overflow-hidden border-2 border-red-200 dark:border-red-900">
          <div className="px-6 py-5 bg-gradient-to-r from-red-500 to-orange-500 text-white">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 animate-pulse" />
                Low Stock Alerts
                <span className="text-xs bg-white/20 px-3 py-1 rounded-full font-semibold">
                  {lowStockProducts.length} Items
                </span>
              </h2>
              <span className="text-sm bg-white/20 px-3 py-1 rounded-full">⚠️ Urgent</span>
            </div>
          </div>
          <div className="p-6">
            <div className="grid gap-4 md:grid-cols-2">
              {lowStockProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 border-l-4 border-red-500 hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full -mr-10 -mt-10 opacity-50"></div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded">
                            #{index + 1}
                          </span>
                          <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                            {product.category}
                          </span>
                        </div>
                        <p className="font-bold text-gray-900 dark:text-white text-lg group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                          {product.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Current Stock</p>
                        <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                          {product.quantity}
                          <span className="text-sm ml-1 text-gray-600 dark:text-gray-400">{product.unit}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Price</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                          ₹{product.price}
                          <span className="text-xs text-gray-500 dark:text-gray-400">/{product.unit}</span>
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-600 dark:text-gray-400">Restock Priority</span>
                        <span className="font-bold text-red-600 dark:text-red-400">
                          {product.quantity < 30 ? 'HIGH 🔥' : 'MEDIUM ⚠️'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
