/**
 * UMKMGo - API Service (Local IndexedDB Backend)
 * 
 * Modul ini sebelumnya terhubung ke backend REST API Laravel eksternal.
 * Sekarang telah dialihkan sepenuhnya ke IndexedDB lokal agar aplikasi berjalan
 * 100% offline-first dan mandiri langsung di dalam perangkat Android.
 */

import {
  initIndexedDB,
  getAllProducts,
  getProductById as getProductByIdDB,
  addProduct,
  updateProduct as updateProductDB,
  deleteProduct as deleteProductDB,
  getAllSales,
  getSaleById as getSaleByIdDB,
  createSale as createSaleDB,
  deleteSale as deleteSaleDB,
  getStatistics as getStatisticsDB,
  type Product,
  type Sale,
  type StatisticsData
} from './indexeddb'

export type { Product, Sale, StatisticsData }

/* Inisialisasi awal saat modul dimuat */
initIndexedDB().catch((err) => {
  console.warn('Inisialisasi IndexedDB ditunda:', err)
})

/* =====================================================
   PRODUK API
===================================================== */

/**
 * Mengambil semua data produk secara lokal dari IndexedDB.
 */
export async function getProducts(): Promise<{
  success: boolean
  data: Product[]
}> {
  try {
    const products = await getAllProducts()
    return {
      success: true,
      data: products
    }
  } catch (error: any) {
    console.error('IndexedDB getProducts error:', error)
    throw new Error(error?.message || 'Gagal memuat produk dari database lokal.')
  }
}

/**
 * Mengambil satu produk berdasarkan ID dari IndexedDB.
 */
export async function getProductById(id: number): Promise<{
  success: boolean
  data: Product
}> {
  try {
    const product = await getProductByIdDB(id)
    if (!product) {
      throw new Error(`Data produk dengan ID ${id} tidak ditemukan.`)
    }
    return {
      success: true,
      data: product
    }
  } catch (error: any) {
    console.error('IndexedDB getProductById error:', error)
    throw new Error(error?.message || 'Gagal memuat detail produk.')
  }
}

/**
 * Menambahkan produk baru ke IndexedDB.
 */
export async function createProduct(product: {
  nama_produk: string
  deskripsi: string
  harga: number
  stok: number
}): Promise<{
  success: boolean
  message: string
  data: Product
}> {
  try {
    const newProduct = await addProduct(product)
    return {
      success: true,
      message: 'Produk berhasil ditambahkan.',
      data: newProduct
    }
  } catch (error: any) {
    console.error('IndexedDB createProduct error:', error)
    throw new Error(error?.message || 'Gagal menambahkan produk.')
  }
}

/**
 * Memperbarui data produk yang tersimpan di IndexedDB.
 */
export async function updateProduct(
  id: number,
  product: {
    nama_produk: string
    deskripsi: string
    harga: number
    stok: number
  }
): Promise<{
  success: boolean
  message: string
  data: Product
}> {
  try {
    const updated = await updateProductDB(id, product)
    return {
      success: true,
      message: 'Produk berhasil diperbarui.',
      data: updated
    }
  } catch (error: any) {
    console.error('IndexedDB updateProduct error:', error)
    throw new Error(error?.message || 'Gagal memperbarui produk.')
  }
}

/**
 * Menghapus produk dari IndexedDB.
 */
export async function deleteProduct(id: number): Promise<{
  success: boolean
  message: string
}> {
  try {
    await deleteProductDB(id)
    return {
      success: true,
      message: 'Produk berhasil dihapus.'
    }
  } catch (error: any) {
    console.error('IndexedDB deleteProduct error:', error)
    throw new Error(error?.message || 'Gagal menghapus produk.')
  }
}

/* =====================================================
   TRANSAKSI / PENJUALAN API
===================================================== */

/**
 * Mengambil semua transaksi dari IndexedDB.
 */
export async function getSales(): Promise<{
  success: boolean
  data: Sale[]
}> {
  try {
    const sales = await getAllSales()
    return {
      success: true,
      data: sales
    }
  } catch (error: any) {
    console.error('IndexedDB getSales error:', error)
    throw new Error(error?.message || 'Gagal memuat data transaksi.')
  }
}

/**
 * Mengambil satu transaksi berdasarkan ID.
 */
export async function getSaleById(id: number): Promise<{
  success: boolean
  data: Sale
}> {
  try {
    const sale = await getSaleByIdDB(id)
    if (!sale) {
      throw new Error(`Transaksi dengan ID ${id} tidak ditemukan.`)
    }
    return {
      success: true,
      data: sale
    }
  } catch (error: any) {
    console.error('IndexedDB getSaleById error:', error)
    throw new Error(error?.message || 'Gagal memuat detail transaksi.')
  }
}

/**
 * Membuat transaksi baru di IndexedDB:
 * Mengurangi stok produk terkait dan mencatat histori transaksi secara otomatis.
 */
export async function createSale(sale: {
  product_id: number
  jumlah: number
}): Promise<{
  success: boolean
  message: string
  data: Sale
}> {
  try {
    const newSale = await createSaleDB(sale)
    return {
      success: true,
      message: 'Transaksi berhasil ditambahkan.',
      data: newSale
    }
  } catch (error: any) {
    console.error('IndexedDB createSale error:', error)
    throw new Error(error?.message || 'Gagal menyimpan transaksi.')
  }
}

/**
 * Menghapus transaksi dan mengembalikan stok produk ke IndexedDB.
 */
export async function deleteSale(id: number): Promise<{
  success: boolean
  message: string
}> {
  try {
    await deleteSaleDB(id)
    return {
      success: true,
      message: 'Transaksi berhasil dihapus.'
    }
  } catch (error: any) {
    console.error('IndexedDB deleteSale error:', error)
    throw new Error(error?.message || 'Gagal menghapus transaksi.')
  }
}

/* =====================================================
   STATISTIK API
===================================================== */

/**
 * Mengambil ringkasan statistik dari IndexedDB.
 */
export async function getStatistics(): Promise<{
  success: boolean
  data: StatisticsData
}> {
  try {
    const stats = await getStatisticsDB()
    return {
      success: true,
      data: stats
    }
  } catch (error: any) {
    console.error('IndexedDB getStatistics error:', error)
    throw new Error(error?.message || 'Gagal memuat statistik.')
  }
}