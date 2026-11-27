import { describe, it, expect, beforeAll } from 'vitest'
import 'fake-indexeddb/auto'
import {
  initIndexedDB,
  getAllProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
  getAllSales,
  createSale,
  deleteSale,
  getStatistics
} from '@/services/indexeddb'
import {
  getProducts as apiGetProducts,
  getProductById as apiGetProductById,
  createProduct as apiCreateProduct,
  updateProduct as apiUpdateProduct,
  deleteProduct as apiDeleteProduct,
  getSales as apiGetSales,
  createSale as apiCreateSale,
  deleteSale as apiDeleteSale,
  getStatistics as apiGetStatistics
} from '@/services/api'

describe('IndexedDB Backend Unit Tests', () => {
  beforeAll(async () => {
    await initIndexedDB()
  })

  it('seharusnya menginisialisasi database dan mengisi data bawaan demo UMKM', async () => {
    const products = await getAllProducts()
    expect(products.length).toBeGreaterThanOrEqual(5)

    const sales = await getAllSales()
    expect(sales.length).toBeGreaterThanOrEqual(4)
  })

  it('seharusnya dapat menambah produk baru', async () => {
    const newProduct = await addProduct({
      nama_produk: 'Kue Lapis Legit Spesial',
      deskripsi: 'Kue basah tradisional',
      harga: 75000,
      stok: 20
    })

    expect(newProduct.id).toBeDefined()
    expect(newProduct.nama_produk).toBe('Kue Lapis Legit Spesial')
    expect(newProduct.stok).toBe(20)

    const retrieved = await getProductById(newProduct.id)
    expect(retrieved).not.toBeNull()
    expect(retrieved?.nama_produk).toBe('Kue Lapis Legit Spesial')
  })

  it('seharusnya dapat memperbarui produk yang ada', async () => {
    const products = await getAllProducts()
    const target = products[0]

    const updated = await updateProduct(target.id, {
      nama_produk: target.nama_produk,
      deskripsi: 'Deskripsi yang diperbarui',
      harga: target.harga + 5000,
      stok: target.stok + 10
    })

    expect(updated.deskripsi).toBe('Deskripsi yang diperbarui')
    expect(updated.harga).toBe(target.harga + 5000)
    expect(updated.stok).toBe(target.stok + 10)
  })

  it('seharusnya dapat melakukan transaksi penjualan dan mengurangi stok produk secara otomatis', async () => {
    // Tambah produk untuk tes transaksi
    const testProduct = await addProduct({
      nama_produk: 'Bakpia Pathok Jogja',
      deskripsi: 'Oleh-oleh khas',
      harga: 30000,
      stok: 15
    })

    // Buat transaksi beli 5 pcs
    const newSale = await createSale({
      product_id: testProduct.id,
      jumlah: 5
    })

    expect(newSale.id).toBeDefined()
    expect(newSale.jumlah).toBe(5)
    expect(newSale.total_harga).toBe(30000 * 5)

    // Cek bahwa stok produk berkurang dari 15 menjadi 10
    const updatedProduct = await getProductById(testProduct.id)
    expect(updatedProduct?.stok).toBe(10)
  })

  it('seharusnya menolak transaksi jika stok tidak mencukupi', async () => {
    const testProduct = await addProduct({
      nama_produk: 'Produk Stok Terbatas',
      deskripsi: 'Barang langka',
      harga: 10000,
      stok: 2
    })

    // Coba beli 10 pcs padahal stok cuma 2
    await expect(
      createSale({
        product_id: testProduct.id,
        jumlah: 10
      })
    ).rejects.toThrow(/Stok tidak cukup/)
  })

  it('seharusnya dapat menghapus transaksi dan mengembalikan stok produk', async () => {
    const testProduct = await addProduct({
      nama_produk: 'Keripik Tempe Renyah',
      deskripsi: 'Camilan gurih',
      harga: 12000,
      stok: 10
    })

    const sale = await createSale({
      product_id: testProduct.id,
      jumlah: 4
    })

    // Stok sekarang harus 6
    let productAfterSale = await getProductById(testProduct.id)
    expect(productAfterSale?.stok).toBe(6)

    // Hapus transaksi penjualan
    const deleted = await deleteSale(sale.id)
    expect(deleted).toBe(true)

    // Stok harus dikembalikan menjadi 10
    let productAfterDelete = await getProductById(testProduct.id)
    expect(productAfterDelete?.stok).toBe(10)
  })

  it('seharusnya mencegah penghapusan produk yang memiliki data transaksi', async () => {
    const testProduct = await addProduct({
      nama_produk: 'Produk Terikat Transaksi',
      deskripsi: 'Uji integritas data',
      harga: 20000,
      stok: 10
    })

    await createSale({
      product_id: testProduct.id,
      jumlah: 1
    })

    // Mencoba menghapus produk yang memiliki histori penjualan
    await expect(deleteProduct(testProduct.id)).rejects.toThrow(
      /tidak dapat dihapus karena sudah memiliki data transaksi/
    )
  })

  it('seharusnya API wrapper (api.ts) berfungsi konsisten dengan respon lokal', async () => {
    const resProducts = await apiGetProducts()
    expect(resProducts.success).toBe(true)
    expect(Array.isArray(resProducts.data)).toBe(true)

    const resSales = await apiGetSales()
    expect(resSales.success).toBe(true)
    expect(Array.isArray(resSales.data)).toBe(true)

    const resStats = await apiGetStatistics()
    expect(resStats.success).toBe(true)
    expect(resStats.data.totalSales).toBeGreaterThan(0)
    expect(resStats.data.totalTransactions).toBeGreaterThan(0)
  })
})
