/**
 * UMKMGo - IndexedDB Service
 * Implementasi database lokal IndexedDB untuk aplikasi mobile Android UMKMGo
 * Menggantikan backend REST API Laravel menjadi penyimpanan lokal offline-first.
 */

export interface Product {
  id: number
  nama_produk: string
  deskripsi: string
  harga: number
  stok: number
  created_at: string
  updated_at?: string
}

export interface Sale {
  id: number
  product_id: number
  jumlah: number
  total_harga: number
  created_at: string
  total?: number
  date?: string
  product?: Product
}

export interface StatisticsData {
  totalSales: number
  totalTransactions: number
  totalProductsSold: number
  bestProduct: {
    nama_produk: string
    total_terjual: number
    total_penjualan: number
  } | null
  sales: Sale[]
}

const DB_NAME = 'umkmgo_local_db'
const DB_VERSION = 1
const STORE_PRODUCTS = 'products'
const STORE_SALES = 'sales'

let dbInstance: IDBDatabase | null = null

/**
 * Membuka koneksi ke IndexedDB dan membuat Object Stores serta Index jika belum ada.
 */
export function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (dbInstance) {
      resolve(dbInstance)
      return
    }

    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB tidak didukung pada platform ini.'))
      return
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
      const db = (event.target as IDBOpenDBRequest).result

      // 1. Store Produk
      if (!db.objectStoreNames.contains(STORE_PRODUCTS)) {
        const productStore = db.createObjectStore(STORE_PRODUCTS, {
          keyPath: 'id',
          autoIncrement: true
        })
        productStore.createIndex('nama_produk', 'nama_produk', { unique: false })
        productStore.createIndex('created_at', 'created_at', { unique: false })
      }

      // 2. Store Transaksi / Penjualan
      if (!db.objectStoreNames.contains(STORE_SALES)) {
        const salesStore = db.createObjectStore(STORE_SALES, {
          keyPath: 'id',
          autoIncrement: true
        })
        salesStore.createIndex('product_id', 'product_id', { unique: false })
        salesStore.createIndex('created_at', 'created_at', { unique: false })
      }
    }

    request.onsuccess = () => {
      dbInstance = request.result

      // Handle bila koneksi terputus tak terduga
      dbInstance.onversionchange = () => {
        dbInstance?.close()
        dbInstance = null
      }

      resolve(dbInstance)
    }

    request.onerror = () => {
      reject(request.error || new Error('Gagal membuka IndexedDB.'))
    }
  })
}

/**
 * Inisialisasi Database dan isi data awal (seed) jika database masih kosong.
 */
export async function initIndexedDB(): Promise<IDBDatabase> {
  const db = await openDB()

  // Cek apakah produk sudah ada
  const count = await new Promise<number>((resolve, reject) => {
    const tx = db.transaction([STORE_PRODUCTS], 'readonly')
    const store = tx.objectStore(STORE_PRODUCTS)
    const countReq = store.count()

    countReq.onsuccess = () => resolve(countReq.result)
    countReq.onerror = () => reject(countReq.error)
  })

  // Jika masih kosong, isi data bawaan UMKM
  if (count === 0) {
    await seedInitialData(db)
  }

  return db
}

/**
 * Data awal demo UMKM agar aplikasi langsung memiliki data siap pakai saat pertama kali dibuka.
 */
async function seedInitialData(db: IDBDatabase): Promise<void> {
  const now = Date.now()
  const oneDay = 24 * 60 * 60 * 1000

  const initialProducts = [
    {
      nama_produk: 'Kopi Susu Gula Aren',
      deskripsi: 'Minuman Kopi Botol 250ml racikan arabika dan gula aren alami',
      harga: 18000,
      stok: 25,
      created_at: new Date(now - oneDay * 5).toISOString()
    },
    {
      nama_produk: 'Keripik Singkong Balado',
      deskripsi: 'Makanan Ringan renyah pedas manis khas UMKM 200g',
      harga: 15000,
      stok: 35,
      created_at: new Date(now - oneDay * 4).toISOString()
    },
    {
      nama_produk: 'Sambal Roa Khas Manado',
      deskripsi: 'Bumbu & Sambal pedas gurih ikan roa asap premium 150g',
      harga: 35000,
      stok: 12,
      created_at: new Date(now - oneDay * 3).toISOString()
    },
    {
      nama_produk: 'Brownies Fudgy Cokelat',
      deskripsi: 'Kue basah cokelat premium tekstur fudgy dan lumer',
      harga: 45000,
      stok: 8,
      created_at: new Date(now - oneDay * 2).toISOString()
    },
    {
      nama_produk: 'Madu Hutan Murni 250ml',
      deskripsi: 'Minuman Herbal madu asli tanpa bahan campuran',
      harga: 65000,
      stok: 4, // Stok menipis (<= 5) untuk demo peringatan stok di Dashboard
      created_at: new Date(now - oneDay * 1).toISOString()
    }
  ]

  // Simpan produk awal secara transactional
  const productIds: number[] = []

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction([STORE_PRODUCTS], 'readwrite')
    const store = tx.objectStore(STORE_PRODUCTS)

    initialProducts.forEach((item) => {
      const req = store.add(item)
      req.onsuccess = () => {
        productIds.push(req.result as number)
      }
    })

    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })

  // Simpan transaksi demo awal
  if (productIds.length >= 4) {
    const initialSales = [
      {
        product_id: productIds[0],
        jumlah: 2,
        total_harga: 18000 * 2,
        created_at: new Date(now - oneDay * 4).toISOString()
      },
      {
        product_id: productIds[1],
        jumlah: 3,
        total_harga: 15000 * 3,
        created_at: new Date(now - oneDay * 3).toISOString()
      },
      {
        product_id: productIds[2],
        jumlah: 1,
        total_harga: 35000 * 1,
        created_at: new Date(now - oneDay * 2).toISOString()
      },
      {
        product_id: productIds[0],
        jumlah: 3,
        total_harga: 18000 * 3,
        created_at: new Date(now - oneDay * 1).toISOString()
      },
      {
        product_id: productIds[3],
        jumlah: 2,
        total_harga: 45000 * 2,
        created_at: new Date(now).toISOString()
      }
    ]

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_SALES], 'readwrite')
      const store = tx.objectStore(STORE_SALES)

      initialSales.forEach((sale) => {
        store.add(sale)
      })

      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  }

  console.log('IndexedDB UMKMGo: Data awal berhasil dibuat')
}

/* =====================================================
   PRODUK OPERATIONS
===================================================== */

/**
 * Mengambil semua produk dari IndexedDB.
 */
export async function getAllProducts(): Promise<Product[]> {
  const db = await openDB()

  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE_PRODUCTS], 'readonly')
    const store = tx.objectStore(STORE_PRODUCTS)
    const request = store.getAll()

    request.onsuccess = () => {
      const results = (request.result || []) as Product[]
      // Urutkan ID terbaru terlebih dahulu
      results.sort((a, b) => (b.id || 0) - (a.id || 0))
      resolve(results)
    }

    request.onerror = () => reject(request.error)
  })
}

/**
 * Mengambil 1 produk berdasarkan ID.
 */
export async function getProductById(id: number): Promise<Product | null> {
  const db = await openDB()
  const numericId = Number(id)

  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE_PRODUCTS], 'readonly')
    const store = tx.objectStore(STORE_PRODUCTS)
    const request = store.get(numericId)

    request.onsuccess = () => {
      resolve(request.result || null)
    }

    request.onerror = () => reject(request.error)
  })
}

/**
 * Menambahkan produk baru ke IndexedDB.
 */
export async function addProduct(product: {
  nama_produk: string
  deskripsi: string
  harga: number
  stok: number
}): Promise<Product> {
  const db = await openDB()

  if (!product.nama_produk || product.nama_produk.trim() === '') {
    throw new Error('Nama produk tidak boleh kosong.')
  }

  const newRecord: Omit<Product, 'id'> = {
    nama_produk: product.nama_produk.trim(),
    deskripsi: product.deskripsi ? product.deskripsi.trim() : '',
    harga: Math.max(0, Number(product.harga) || 0),
    stok: Math.max(0, Number(product.stok) || 0),
    created_at: new Date().toISOString()
  }

  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE_PRODUCTS], 'readwrite')
    const store = tx.objectStore(STORE_PRODUCTS)
    const request = store.add(newRecord)

    request.onsuccess = () => {
      const id = request.result as number
      resolve({
        ...newRecord,
        id
      })
    }

    request.onerror = () => reject(request.error)
  })
}

/**
 * Memperbarui produk yang sudah ada di IndexedDB.
 */
export async function updateProduct(
  id: number,
  product: {
    nama_produk: string
    deskripsi: string
    harga: number
    stok: number
  }
): Promise<Product> {
  const db = await openDB()
  const numericId = Number(id)

  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE_PRODUCTS], 'readwrite')
    const store = tx.objectStore(STORE_PRODUCTS)
    const getReq = store.get(numericId)

    getReq.onsuccess = () => {
      const existing = getReq.result as Product | undefined
      if (!existing) {
        reject(new Error(`Produk dengan ID ${numericId} tidak ditemukan.`))
        return
      }

      const updated: Product = {
        ...existing,
        nama_produk: product.nama_produk?.trim() ?? existing.nama_produk,
        deskripsi: product.deskripsi !== undefined ? product.deskripsi.trim() : existing.deskripsi,
        harga: product.harga !== undefined ? Math.max(0, Number(product.harga)) : existing.harga,
        stok: product.stok !== undefined ? Math.max(0, Number(product.stok)) : existing.stok,
        updated_at: new Date().toISOString()
      }

      const putReq = store.put(updated)
      putReq.onsuccess = () => resolve(updated)
      putReq.onerror = () => reject(putReq.error)
    }

    getReq.onerror = () => reject(getReq.error)
  })
}

/**
 * Menghapus produk dari IndexedDB.
 * Mencegah penghapusan jika produk sudah pernah tercatat dalam transaksi.
 */
export async function deleteProduct(id: number): Promise<boolean> {
  const db = await openDB()
  const numericId = Number(id)

  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE_PRODUCTS, STORE_SALES], 'readwrite')
    const productStore = tx.objectStore(STORE_PRODUCTS)
    const salesStore = tx.objectStore(STORE_SALES)

    // Cek apakah ada transaksi yang memakai product_id ini
    const salesIndex = salesStore.index('product_id')
    const countReq = salesIndex.count(IDBKeyRange.only(numericId))

    countReq.onsuccess = () => {
      if (countReq.result > 0) {
        reject(new Error('Produk tidak dapat dihapus karena sudah memiliki data transaksi.'))
        return
      }

      const deleteReq = productStore.delete(numericId)
      deleteReq.onsuccess = () => resolve(true)
      deleteReq.onerror = () => reject(deleteReq.error)
    }

    countReq.onerror = () => reject(countReq.error)
  })
}

/* =====================================================
   TRANSAKSI / PENJUALAN OPERATIONS
===================================================== */

/**
 * Mengambil semua transaksi dari IndexedDB beserta data produk terkait.
 */
export async function getAllSales(): Promise<Sale[]> {
  const db = await openDB()

  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE_SALES, STORE_PRODUCTS], 'readonly')
    const salesStore = tx.objectStore(STORE_SALES)
    const productStore = tx.objectStore(STORE_PRODUCTS)

    const salesReq = salesStore.getAll()
    const productsReq = productStore.getAll()

    let salesData: Sale[] = []
    let productsData: Product[] = []
    let completed = 0

    const checkComplete = () => {
      completed++
      if (completed === 2) {
        // Buat map pencarian produk
        const productMap = new Map<number, Product>()
        productsData.forEach((p) => productMap.set(p.id, p))

        // Hubungkan penjualan dengan produk
        const enrichedSales = salesData.map((sale) => {
          const product = productMap.get(Number(sale.product_id))
          return {
            ...sale,
            id: Number(sale.id),
            product_id: Number(sale.product_id),
            jumlah: Number(sale.jumlah),
            total_harga: Number(sale.total_harga),
            total: Number(sale.total_harga),
            date: sale.created_at,
            product: product || {
              id: Number(sale.product_id),
              nama_produk: `Produk #${sale.product_id}`,
              deskripsi: 'Produk',
              harga: 0,
              stok: 0,
              created_at: sale.created_at
            }
          }
        })

        // Urutkan transaksi terbaru di atas
        enrichedSales.sort((a, b) => (b.id || 0) - (a.id || 0))
        resolve(enrichedSales)
      }
    }

    salesReq.onsuccess = () => {
      salesData = salesReq.result || []
      checkComplete()
    }
    salesReq.onerror = () => reject(salesReq.error)

    productsReq.onsuccess = () => {
      productsData = productsReq.result || []
      checkComplete()
    }
    productsReq.onerror = () => reject(productsReq.error)
  })
}

/**
 * Mengambil 1 transaksi berdasarkan ID.
 */
export async function getSaleById(id: number): Promise<Sale | null> {
  const sales = await getAllSales()
  const found = sales.find((s) => s.id === Number(id))
  return found || null
}

/**
 * Membuat transaksi baru secara atomik:
 * 1. Mengecek stok produk mencukupi
 * 2. Mengurangi stok produk di store products
 * 3. Menyimpan data transaksi di store sales
 */
export async function createSale(data: {
  product_id: number
  jumlah: number
}): Promise<Sale> {
  const db = await openDB()
  const productId = Number(data.product_id)
  const quantity = Number(data.jumlah)

  if (!productId) {
    throw new Error('ID produk harus dipilih.')
  }

  if (!quantity || quantity <= 0) {
    throw new Error('Jumlah transaksi harus lebih dari 0.')
  }

  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE_PRODUCTS, STORE_SALES], 'readwrite')
    const productStore = tx.objectStore(STORE_PRODUCTS)
    const salesStore = tx.objectStore(STORE_SALES)

    const productReq = productStore.get(productId)

    productReq.onsuccess = () => {
      const product = productReq.result as Product | undefined

      if (!product) {
        reject(new Error('Produk tidak ditemukan.'))
        return
      }

      if (Number(product.stok) < quantity) {
        reject(new Error(`Stok tidak cukup. Stok tersedia: ${product.stok}`))
        return
      }

      // Kurangi stok produk
      const updatedProduct: Product = {
        ...product,
        stok: Number(product.stok) - quantity,
        updated_at: new Date().toISOString()
      }

      const updateReq = productStore.put(updatedProduct)

      updateReq.onsuccess = () => {
        const totalHarga = Number(product.harga) * quantity
        const newSaleRecord = {
          product_id: productId,
          jumlah: quantity,
          total_harga: totalHarga,
          created_at: new Date().toISOString()
        }

        const addSaleReq = salesStore.add(newSaleRecord)

        addSaleReq.onsuccess = () => {
          const saleId = addSaleReq.result as number
          const resultSale: Sale = {
            ...newSaleRecord,
            id: saleId,
            total: totalHarga,
            date: newSaleRecord.created_at,
            product: updatedProduct
          }
          resolve(resultSale)
        }

        addSaleReq.onerror = () => reject(addSaleReq.error)
      }

      updateReq.onerror = () => reject(updateReq.error)
    }

    productReq.onerror = () => reject(productReq.error)
  })
}

/**
 * Menghapus transaksi dari IndexedDB dan mengembalikan stok produk yang sebelumnya terjual.
 */
export async function deleteSale(id: number): Promise<boolean> {
  const db = await openDB()
  const numericId = Number(id)

  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE_PRODUCTS, STORE_SALES], 'readwrite')
    const productStore = tx.objectStore(STORE_PRODUCTS)
    const salesStore = tx.objectStore(STORE_SALES)

    const saleReq = salesStore.get(numericId)

    saleReq.onsuccess = () => {
      const sale = saleReq.result as Sale | undefined
      if (!sale) {
        reject(new Error('Transaksi tidak ditemukan.'))
        return
      }

      const productId = Number(sale.product_id)
      const quantityToRestore = Number(sale.jumlah)

      // Cari produk untuk mengembalikan stok
      const productReq = productStore.get(productId)

      productReq.onsuccess = () => {
        const product = productReq.result as Product | undefined

        // Jika produk masih ada, kembalikan stoknya
        if (product) {
          const restoredProduct: Product = {
            ...product,
            stok: Number(product.stok) + quantityToRestore,
            updated_at: new Date().toISOString()
          }
          productStore.put(restoredProduct)
        }

        // Hapus transaksi
        const deleteReq = salesStore.delete(numericId)
        deleteReq.onsuccess = () => resolve(true)
        deleteReq.onerror = () => reject(deleteReq.error)
      }

      productReq.onerror = () => reject(productReq.error)
    }

    saleReq.onerror = () => reject(saleReq.error)
  })
}

/* =====================================================
   STATISTICS
===================================================== */

/**
 * Menghitung ringkasan statistik dari IndexedDB.
 */
export async function getStatistics(): Promise<StatisticsData> {
  const sales = await getAllSales()

  const totalSales = sales.reduce((acc, curr) => acc + Number(curr.total_harga || 0), 0)
  const totalTransactions = sales.length
  const totalProductsSold = sales.reduce((acc, curr) => acc + Number(curr.jumlah || 0), 0)

  // Hitung produk terlaris
  const salesByProduct: Record<string, { total_terjual: number; total_penjualan: number }> = {}

  sales.forEach((s) => {
    const name = s.product?.nama_produk || `Produk #${s.product_id}`
    if (!salesByProduct[name]) {
      salesByProduct[name] = { total_terjual: 0, total_penjualan: 0 }
    }
    salesByProduct[name].total_terjual += Number(s.jumlah || 0)
    salesByProduct[name].total_penjualan += Number(s.total_harga || 0)
  })

  let bestProduct: StatisticsData['bestProduct'] = null
  let maxSold = 0

  Object.entries(salesByProduct).forEach(([name, data]) => {
    if (data.total_terjual > maxSold) {
      maxSold = data.total_terjual
      bestProduct = {
        nama_produk: name,
        total_terjual: data.total_terjual,
        total_penjualan: data.total_penjualan
      }
    }
  })

  return {
    totalSales,
    totalTransactions,
    totalProductsSold,
    bestProduct,
    sales
  }
}
