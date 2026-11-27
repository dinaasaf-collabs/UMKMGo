/**
 * UMKMGo - Local Database Wrapper (IndexedDB)
 * 
 * Modul ini menyediakan fungsi database lokal berbasis IndexedDB,
 * menggantikan implementasi SQLite sebelumnya agar kompatibel secara native
 * di Android WebView maupun web browser tanpa dependensi binary tambahan.
 */

import {
  initIndexedDB,
  openDB,
  getAllProducts,
  getProductById as getProductByIdDB,
  addProduct as addProductDB,
  updateProduct as updateProductDB,
  deleteProduct as deleteProductDB,
  getAllSales,
  getSaleById as getSaleByIdDB,
  createSale as createSaleDB,
  deleteSale as deleteSaleDB,
  getStatistics as getStatisticsDB,
  type Product,
  type Sale
} from '@/services/indexeddb'

export type { Product, Sale }

let isInitialized = false

/**
 * Inisialisasi Database IndexedDB
 */
export async function initDatabase(): Promise<IDBDatabase> {
  const db = await initIndexedDB()
  isInitialized = true
  console.log('Database UMKMGo (IndexedDB) berhasil diinisialisasi')
  return db
}

/**
 * Mengambil instance koneksi database
 */
export async function getDatabase(): Promise<IDBDatabase> {
  return await openDB()
}

/* ==========================================
   PRODUCTS
========================================== */

export async function getProducts(): Promise<Product[]> {
  return await getAllProducts()
}

export async function getProductById(id: number): Promise<Product | null> {
  return await getProductByIdDB(id)
}

export async function addProduct(
  name: string,
  category: string,
  price: number,
  stock: number
): Promise<Product> {
  return await addProductDB({
    nama_produk: name,
    deskripsi: category,
    harga: price,
    stok: stock
  })
}

export async function updateProduct(
  id: number,
  name: string,
  category: string,
  price: number,
  stock: number
): Promise<Product> {
  return await updateProductDB(id, {
    nama_produk: name,
    deskripsi: category,
    harga: price,
    stok: stock
  })
}

export async function deleteProduct(id: number): Promise<boolean> {
  return await deleteProductDB(id)
}

/* ==========================================
   TRANSACTIONS / SALES
========================================== */

export async function getTransactions(): Promise<Sale[]> {
  return await getAllSales()
}

export async function getTransactionById(id: number): Promise<Sale | null> {
  return await getSaleByIdDB(id)
}

export async function createTransaction(
  productId: number,
  quantity: number
): Promise<Sale> {
  return await createSaleDB({
    product_id: productId,
    jumlah: quantity
  })
}

export async function deleteTransaction(id: number): Promise<boolean> {
  return await deleteSaleDB(id)
}

/* ==========================================
   STATISTICS
========================================== */

export async function getTotalSales(): Promise<number> {
  const stats = await getStatisticsDB()
  return stats.totalSales
}

export async function getTotalTransactions(): Promise<number> {
  const stats = await getStatisticsDB()
  return stats.totalTransactions
}

export async function getTotalProductsSold(): Promise<number> {
  const stats = await getStatisticsDB()
  return stats.totalProductsSold
}

export async function getBestProduct(): Promise<any> {
  const stats = await getStatisticsDB()
  return stats.bestProduct
}

export async function getBestProducts(limit: number = 3): Promise<any[]> {
  const stats = await getStatisticsDB()
  const sales = stats.sales

  const salesMap: Record<string, { total_sold: number; total_sales: number; product_name: string }> = {}
  sales.forEach((s) => {
    const name = s.product?.nama_produk || `Produk #${s.product_id}`
    if (!salesMap[name]) {
      salesMap[name] = { product_name: name, total_sold: 0, total_sales: 0 }
    }
    salesMap[name].total_sold += Number(s.jumlah || 0)
    salesMap[name].total_sales += Number(s.total_harga || 0)
  })

  return Object.values(salesMap)
    .sort((a, b) => b.total_sold - a.total_sold)
    .slice(0, Math.max(1, limit))
}

export async function getDailySales(): Promise<any[]> {
  const stats = await getStatisticsDB()
  const sales = stats.sales

  const dailyMap: Record<string, { date: string; total_sales: number; total_quantity: number }> = {}
  sales.forEach((s) => {
    const dateKey = (s.created_at || '').substring(0, 10)
    if (!dailyMap[dateKey]) {
      dailyMap[dateKey] = { date: dateKey, total_sales: 0, total_quantity: 0 }
    }
    dailyMap[dateKey].total_sales += Number(s.total_harga || 0)
    dailyMap[dateKey].total_quantity += Number(s.jumlah || 0)
  })

  return Object.values(dailyMap).sort((a, b) => a.date.localeCompare(b.date))
}
