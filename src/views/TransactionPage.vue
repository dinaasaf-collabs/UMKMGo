<template>
  <ion-page>

    <!-- HEADER -->
    <ion-header class="main-header">
      <ion-toolbar>

        <ion-buttons slot="start">
          <ion-button @click="router.push('/dashboard')">
            ←
          </ion-button>
        </ion-buttons>

        <div class="brand">
          <div class="brand-icon">
            🛒
          </div>

          <div>
            <div class="brand-title">
              UMKMGo
            </div>

            <div class="brand-subtitle">
              Kelola Usaha, Lebih Mudah
            </div>
          </div>
        </div>

      </ion-toolbar>
    </ion-header>


    <ion-content class="transaction-page">

      <!-- JUDUL -->
      <div class="page-header">

        <div class="title-section">

          <div class="title-icon">
            🛒
          </div>

          <div>
            <h1>Transaksi</h1>

            <p>
              Kelola transaksi penjualan
            </p>
          </div>

        </div>

        <ion-button
          class="add-button"
          @click="openAddForm"
        >
          <span class="plus-icon">＋</span>
          Tambah
        </ion-button>

      </div>


      <!-- SUMMARY -->
      <div class="summary-card">

        <div class="summary-left">

          <div class="summary-icon">
            💰
          </div>

          <div>

            <span>Total Penjualan</span>

            <strong>
              Rp {{ totalSales.toLocaleString('id-ID') }}
            </strong>

          </div>

        </div>

        <div class="summary-label">
          Semua transaksi
        </div>

      </div>


      <!-- SEARCH -->
      <div class="search-wrapper">

        <ion-searchbar
          v-model="search"
          placeholder="Cari transaksi..."
        ></ion-searchbar>

        <ion-button
          fill="outline"
          class="filter-button"
        >
          Filter
        </ion-button>

      </div>


      <!-- JUMLAH TRANSAKSI -->
      <div class="transaction-count">

        <div class="count-left">

          <div class="count-icon">
            🛒
          </div>

          <div>

            <span>Total Transaksi</span>

            <strong>
              {{ filteredTransactions.length }}
            </strong>

          </div>

        </div>

        <div class="count-label">
          Transaksi tercatat
        </div>

      </div>


      <!-- LOADING -->
      <div
        v-if="loading"
        class="loading-state"
      >

        <ion-spinner></ion-spinner>

        <p>
          Memuat data transaksi...
        </p>

      </div>


      <!-- DAFTAR TRANSAKSI -->
      <div
        v-else
        class="transaction-list"
      >

        <div
          v-for="transaction in filteredTransactions"
          :key="transaction.id"
          class="transaction-card"
        >

          <!-- ICON -->
          <div class="transaction-icon">
            🛒
          </div>


          <!-- INFORMASI -->
          <div class="transaction-info">

            <h3>
              {{ transaction.product_name }}
            </h3>

            <span class="date">
              📅 {{ formatDate(transaction.date) }}
            </span>

            <span class="quantity">
              Jumlah: {{ transaction.quantity }}
            </span>

          </div>


          <!-- TOTAL -->
          <div class="transaction-total">

            <strong>
              Rp {{ transaction.total.toLocaleString('id-ID') }}
            </strong>

            <ion-button
              fill="clear"
              class="delete-button"
              @click="deleteTransaction(transaction.id)"
            >
              🗑️
            </ion-button>

          </div>

        </div>

      </div>


      <!-- KOSONG -->
      <div
        v-if="
          !loading &&
          filteredTransactions.length === 0
        "
        class="empty-state"
      >

        <div class="empty-icon">
          🛒
        </div>

        <h3>
          Belum ada transaksi
        </h3>

        <p>
          Tambahkan transaksi penjualan pertama Anda.
        </p>

        <ion-button
          class="empty-button"
          @click="openAddForm"
        >
          ＋ Tambah Transaksi
        </ion-button>

      </div>


      <!-- MODAL TAMBAH TRANSAKSI -->
      <ion-modal
        :is-open="showForm"
        @didDismiss="closeForm"
      >

        <ion-header class="modal-header">

          <ion-toolbar>

            <ion-title>
              Tambah Transaksi
            </ion-title>

            <ion-buttons slot="end">

              <ion-button @click="closeForm">
                Tutup
              </ion-button>

            </ion-buttons>

          </ion-toolbar>

        </ion-header>


        <ion-content class="modal-content">

          <div class="form-container">

            <!-- JUDUL FORM -->
            <div class="form-title">

              <div class="form-icon">
                🛒
              </div>

              <div>

                <h2>
                  Transaksi Baru
                </h2>

                <p>
                  Masukkan informasi penjualan
                </p>

              </div>

            </div>


            <!-- PRODUK -->
            <ion-item class="form-item">

              <ion-label position="stacked">
                Nama Produk
              </ion-label>

              <ion-select
                v-model="form.product_id"
                placeholder="Pilih produk"
              >

                <ion-select-option
                  v-for="product in products"
                  :key="product.id"
                  :value="product.id"
                >

                  {{ product.name }}
                  — Rp
                  {{ Number(product.price).toLocaleString('id-ID') }}

                </ion-select-option>

              </ion-select>

            </ion-item>


            <!-- JUMLAH -->
            <ion-item class="form-item">

              <ion-label position="stacked">
                Jumlah
              </ion-label>

              <ion-input
                v-model.number="form.quantity"
                type="number"
                placeholder="Contoh: 2"
              ></ion-input>

            </ion-item>


            <!-- STOK -->
            <div
              v-if="selectedProduct"
              class="stock-preview"
            >

              <span>
                Stok tersedia
              </span>

              <strong>
                {{ selectedProduct.stock }}
              </strong>

            </div>


            <!-- TOTAL -->
            <div class="total-preview">

              <div>

                <span>
                  Total Penjualan
                </span>

                <small>
                  Jumlah × Harga
                </small>

              </div>

              <strong>
                Rp
                {{ transactionTotal.toLocaleString('id-ID') }}
              </strong>

            </div>


            <!-- SIMPAN -->
            <ion-button
              expand="block"
              class="save-button"
              @click="saveTransaction"
            >
              Simpan Transaksi
            </ion-button>

          </div>

        </ion-content>

      </ion-modal>

    </ion-content>

  </ion-page>
</template>


<script setup lang="ts">

import { useRouter } from 'vue-router'

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonSearchbar,
  IonModal,
  IonButtons,
  IonItem,
  IonLabel,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  toastController,
  onIonViewWillEnter
} from '@ionic/vue'

import {
  computed,
  ref
} from 'vue'


/* =========================
   ROUTER
========================= */

const router = useRouter()


/* =========================
   INDEXEDDB API
========================= */

import {
  getProducts,
  getSales,
  createSale,
  deleteSale
} from '@/services/api'


/* =========================
   INTERFACE PRODUK
========================= */

interface Product {

  id: number

  name: string

  category: string

  price: number

  stock: number

}


/* =========================
   INTERFACE TRANSAKSI
========================= */

interface Transaction {

  id: number

  product_id: number

  quantity: number

  total: number

  date: string

  product_name: string

  product_price: number

}


/* =========================
   DATA
========================= */

const products =
  ref<Product[]>([])

const transactions =
  ref<Transaction[]>([])

const search =
  ref('')

const showForm =
  ref(false)

const loading =
  ref(false)


/* =========================
   FORM
========================= */

const form =
  ref({

    product_id: 0,

    quantity: 0

  })


/* =========================
   TOAST
========================= */

const showToast =
  async (
    message: string,
    color:
      | 'success'
      | 'danger'
      | 'primary' = 'primary'
  ) => {

    const toast =
      await toastController.create({

        message,

        duration: 2000,

        position: 'top',

        color

      })

    await toast.present()

  }


/* =========================
   LOAD PRODUK
========================= */

const loadProducts =
  async () => {

    try {

      const result =
        await getProducts()

      console.log(
        'Produk dari IndexedDB:',
        result
      )

      const data =
        result.data || []


      products.value =
        data.map(
          (product: any) => ({

            id:
              Number(product.id),

            name:
              product.nama_produk,

            category:
              product.deskripsi || 'Produk',

            price:
              Number(product.harga),

            stock:
              Number(product.stok)

          })
        )


    } catch (error) {

      console.error(
        'Gagal mengambil produk:',
        error
      )


      await showToast(
        'Gagal mengambil data produk.',
        'danger'
      )

    }

  }


/* =========================
   LOAD TRANSAKSI
========================= */

const loadTransactions =
  async () => {

    try {

      const result =
        await getSales()

      console.log(
        'Transaksi dari IndexedDB:',
        result
      )

      const data =
        result.data || []


      transactions.value =
        data.map(
          (sale: any) => ({

            id:
              Number(sale.id),

            product_id:
              Number(sale.product_id),

            quantity:
              Number(sale.jumlah),

            total:
              Number(sale.total_harga),

            date:
              sale.created_at || '',

            product_name:
              sale.product?.nama_produk ||
              `Produk #${sale.product_id}`,

            product_price:
              Number(
                sale.product?.harga || 0
              )

          })
        )


    } catch (error) {

      console.error(
        'Gagal mengambil transaksi:',
        error
      )


      await showToast(
        'Gagal mengambil data transaksi.',
        'danger'
      )

    }

  }


/* =========================
   LOAD SEMUA DATA
========================= */

const loadData =
  async () => {

    try {

      loading.value = true


      await Promise.all([

        loadProducts(),

        loadTransactions()

      ])


    } catch (error) {

      console.error(
        'Gagal memuat data:',
        error
      )

    } finally {

      loading.value = false

    }

  }


/* =========================
   PRODUK TERPILIH
========================= */

const selectedProduct =
  computed(() => {

    return products.value.find(

      product =>

        product.id ===
        Number(
          form.value.product_id
        )

    )

  })


/* =========================
   HARGA PRODUK
========================= */

const selectedPrice =
  computed(() => {

    if (!selectedProduct.value) {

      return 0

    }

    return Number(
      selectedProduct.value.price
    )

  })


/* =========================
   TOTAL TRANSAKSI
========================= */

const transactionTotal =
  computed(() => {

    return (

      Number(
        form.value.quantity
      ) *

      selectedPrice.value

    )

  })


/* =========================
   SEARCH
========================= */

const filteredTransactions =
  computed(() => {

    const keyword =
      search.value
        .toLowerCase()
        .trim()


    return transactions.value.filter(

      transaction =>

        transaction.product_name
          .toLowerCase()
          .includes(keyword)

    )

  })


/* =========================
   TOTAL PENJUALAN
========================= */

const totalSales =
  computed(() => {

    return transactions.value.reduce(

      (total, transaction) =>

        total +
        Number(
          transaction.total
        ),

      0

    )

  })


/* =========================
   FORMAT TANGGAL
========================= */

const formatDate =
  (
    date: string
  ) => {

    if (!date) {

      return '-'

    }


    try {

      return new Date(date)
        .toLocaleDateString(
          'id-ID',
          {

            day: '2-digit',

            month: '2-digit',

            year: 'numeric'

          }
        )

    } catch {

      return date

    }

  }


/* =========================
   BUKA FORM
========================= */

const openAddForm =
  () => {

    form.value = {

      product_id: 0,

      quantity: 0

    }

    showForm.value = true

  }


/* =========================
   TUTUP FORM
========================= */

const closeForm =
  () => {

    showForm.value = false

  }


/* =========================
   SIMPAN TRANSAKSI
========================= */

const saveTransaction =
  async () => {

    if (
      !form.value.product_id
    ) {

      await showToast(
        'Silakan pilih produk.',
        'danger'
      )

      return

    }


    const quantity =
      Number(
        form.value.quantity
      )


    if (

      !Number.isInteger(
        quantity
      ) ||

      quantity <= 0

    ) {

      await showToast(
        'Jumlah harus berupa angka lebih dari 0.',
        'danger'
      )

      return

    }


    if (
      !selectedProduct.value
    ) {

      await showToast(
        'Produk tidak ditemukan.',
        'danger'
      )

      return

    }


    if (

      quantity >

      Number(
        selectedProduct.value.stock
      )

    ) {

      await showToast(

        `Stok tidak cukup. Stok tersedia: ${selectedProduct.value.stock}`,

        'danger'

      )

      return

    }


    try {

      const result =
        await createSale({
          product_id:
            Number(
              form.value.product_id
            ),
          jumlah:
            quantity
        })

      console.log(
        'Response simpan transaksi:',
        result
      )

      if (!result.success) {

        throw new Error(
          result.message ||
          'Gagal menyimpan transaksi.'
        )

      }


      await showToast(
        'Transaksi berhasil ditambahkan.',
        'success'
      )


      closeForm()


      form.value = {

        product_id: 0,

        quantity: 0

      }


      await loadProducts()

      await loadTransactions()


    } catch (error: any) {

      console.error(
        'Gagal menyimpan transaksi:',
        error
      )


      await showToast(

        error?.message ||
        'Gagal menyimpan transaksi.',

        'danger'

      )

    }

  }


/* =========================
   HAPUS TRANSAKSI
========================= */

const deleteTransaction =
  async (
    id: number
  ) => {

    try {

      const result =
        await deleteSale(id)

      console.log(
        'Response hapus transaksi:',
        result
      )

      if (!result.success) {

        throw new Error(
          result.message ||
          'Gagal menghapus transaksi.'
        )

      }


      await showToast(

        'Transaksi berhasil dihapus.',

        'success'

      )


      await loadTransactions()

      await loadProducts()


    } catch (error: any) {

      console.error(
        'Gagal menghapus transaksi:',
        error
      )


      await showToast(

        error?.message ||
        'Gagal menghapus transaksi.',

        'danger'

      )

    }

  }


/* =========================
   SAAT HALAMAN DIBUKA
========================= */

onIonViewWillEnter(
  async () => {

    console.log(
      'TransactionPage berhasil dibuka'
    )

    await loadData()

  }
)

</script>


<style scoped>

.transaction-page {
  --background: #f6faf8;
}


/* =========================
   HEADER
========================= */

.main-header ion-toolbar {

  --background: #16875b;

  --color: white;

  min-height: 72px;

  padding: 8px 22px;

}

.brand {

  display: flex;

  align-items: center;

  gap: 12px;

}

.brand-icon {

  width: 42px;

  height: 42px;

  border-radius: 12px;

  background:
    rgba(255,255,255,0.18);

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 21px;

}

.brand-title {

  color: white;

  font-size: 21px;

  font-weight: 800;

}

.brand-subtitle {

  color:
    rgba(255,255,255,0.85);

  font-size: 11px;

  margin-top: 2px;

}


/* =========================
   JUDUL
========================= */

.page-header {

  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 15px;

  padding: 25px 22px 18px;

}

.title-section {

  display: flex;

  align-items: center;

  gap: 14px;

}

.title-icon {

  width: 52px;

  height: 52px;

  border-radius: 16px;

  background: #e4f6ee;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 25px;

}

.page-header h1 {

  margin: 0;

  color: #17352a;

  font-size: 26px;

  font-weight: 800;

}

.page-header p {

  margin: 4px 0 0;

  color: #789088;

  font-size: 13px;

}


/* =========================
   TOMBOL TAMBAH
========================= */

.add-button {

  --background: #16875b;

  --background-hover: #10734c;

  --border-radius: 12px;

  --box-shadow:
    0 5px 12px
    rgba(22,135,91,0.20);

  font-weight: 700;

  text-transform: none;

  min-height: 45px;

}

.plus-icon {

  font-size: 21px;

  margin-right: 4px;

}


/* =========================
   SUMMARY
========================= */

.summary-card {

  margin: 0 22px 18px;

  padding: 16px 18px;

  border-radius: 17px;

  background:
    linear-gradient(
      135deg,
      #e5f7ef,
      #f0faf6
    );

  border: 1px solid #d6eee3;

  display: flex;

  align-items: center;

  justify-content: space-between;

}

.summary-left {

  display: flex;

  align-items: center;

  gap: 13px;

}

.summary-icon {

  width: 47px;

  height: 47px;

  border-radius: 14px;

  background: white;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 23px;

  box-shadow:
    0 2px 8px
    rgba(0,0,0,0.05);

}

.summary-card span {

  display: block;

  color: #528270;

  font-size: 12px;

}

.summary-card strong {

  display: block;

  color: #16875b;

  font-size: 24px;

  line-height: 1.2;

  margin-top: 2px;

}

.summary-label {

  color: #79a090;

  font-size: 11px;

}


/* =========================
   SEARCH
========================= */

.search-wrapper {

  display: flex;

  align-items: center;

  gap: 10px;

  padding: 0 22px 18px;

}

.search-wrapper ion-searchbar {

  flex: 1;

  --background: white;

  --border-radius: 13px;

  --box-shadow:
    0 2px 10px
    rgba(40,80,60,0.07);

  padding: 0;

}

.filter-button {

  --border-color: #cfe6dc;

  --color: #16875b;

  --border-radius: 12px;

  height: 48px;

  text-transform: none;

  font-weight: 600;

  min-width: 90px;

}


/* =========================
   TOTAL TRANSAKSI
========================= */

.transaction-count {

  margin: 0 22px 18px;

  padding: 16px 18px;

  border-radius: 17px;

  background: white;

  border: 1px solid #e6efeb;

  display: flex;

  align-items: center;

  justify-content: space-between;

  box-shadow:
    0 3px 10px
    rgba(30,80,60,0.04);

}

.count-left {

  display: flex;

  align-items: center;

  gap: 13px;

}

.count-icon {

  width: 45px;

  height: 45px;

  border-radius: 13px;

  background: #e8f7f0;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 21px;

}

.transaction-count span {

  display: block;

  color: #789088;

  font-size: 12px;

}

.transaction-count strong {

  display: block;

  color: #16875b;

  font-size: 24px;

  line-height: 1.2;

  margin-top: 2px;

}

.count-label {

  color: #79a090;

  font-size: 11px;

}


/* =========================
   LOADING
========================= */

.loading-state {

  padding: 60px 20px;

  text-align: center;

  color: #6f8c80;

}

.loading-state ion-spinner {

  width: 35px;

  height: 35px;

}

.loading-state p {

  margin-top: 12px;

  font-size: 13px;

}


/* =========================
   LIST
========================= */

.transaction-list {

  padding: 0 22px 25px;

}


/* =========================
   CARD
========================= */

.transaction-card {

  background: white;

  border: 1px solid #e6efeb;

  border-radius: 17px;

  padding: 15px;

  margin-bottom: 13px;

  display: flex;

  align-items: center;

  gap: 14px;

  box-shadow:
    0 4px 14px
    rgba(30,80,60,0.06);

}


/* =========================
   ICON
========================= */

.transaction-icon {

  width: 65px;

  height: 65px;

  min-width: 65px;

  border-radius: 15px;

  background:
    linear-gradient(
      135deg,
      #e9f7f0,
      #d7eee4
    );

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 28px;

}


/* =========================
   INFO
========================= */

.transaction-info {

  flex: 1;

  min-width: 0;

}

.transaction-info h3 {

  margin: 0 0 6px;

  color: #17352a;

  font-size: 16px;

  font-weight: 750;

}

.date {

  display: block;

  color: #789088;

  font-size: 12px;

  margin-bottom: 5px;

}

.quantity {

  display: inline-block;

  padding: 3px 8px;

  border-radius: 20px;

  background: #e8f7f0;

  color: #25805f;

  font-size: 11px;

}


/* =========================
   TOTAL
========================= */

.transaction-total {

  text-align: right;

  display: flex;

  flex-direction: column;

  align-items: flex-end;

  gap: 5px;

}

.transaction-total strong {

  color: #16875b;

  font-size: 15px;

  font-weight: 800;

  white-space: nowrap;

}

.delete-button {

  --color: #e34b55;

  --background: #ffebed;

  width: 38px;

  height: 38px;

  margin: 0;

  --border-radius: 10px;

}


/* =========================
   EMPTY
========================= */

.empty-state {

  margin: 10px 22px;

  padding: 45px 20px;

  text-align: center;

  background: white;

  border-radius: 18px;

  border: 1px solid #e6efeb;

}

.empty-icon {

  font-size: 50px;

  margin-bottom: 10px;

}

.empty-state h3 {

  margin: 0;

  color: #244237;

  font-size: 18px;

}

.empty-state p {

  color: #81948c;

  font-size: 13px;

  margin: 8px 0 20px;

}

.empty-button {

  --background: #16875b;

  --border-radius: 11px;

  text-transform: none;

}


/* =========================
   MODAL
========================= */

.modal-header ion-toolbar {

  --background: #16875b;

  --color: white;

}

.modal-header ion-title {

  font-weight: 700;

}

.modal-content {

  --background: #f6faf8;

}

.form-container {

  padding: 22px;

}

.form-title {

  display: flex;

  align-items: center;

  gap: 13px;

  margin-bottom: 22px;

}

.form-icon {

  width: 48px;

  height: 48px;

  border-radius: 14px;

  background: #e2f5ec;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 22px;

}

.form-title h2 {

  margin: 0;

  color: #17352a;

  font-size: 20px;

}

.form-title p {

  margin: 3px 0 0;

  color: #81948c;

  font-size: 12px;

}


/* =========================
   FORM
========================= */

.form-item {

  --background: white;

  --border-radius: 13px;

  --padding-start: 15px;

  --padding-end: 15px;

  margin-bottom: 14px;

  border: 1px solid #e4eee9;

}

.form-item ion-label {

  color: #527568 !important;

  font-weight: 600;

  margin-bottom: 7px;

}


/* =========================
   STOK
========================= */

.stock-preview {

  display: flex;

  align-items: center;

  justify-content: space-between;

  padding: 12px 15px;

  margin-top: 4px;

  margin-bottom: 10px;

  border-radius: 12px;

  background: #ffffff;

  border: 1px solid #e4eee9;

}

.stock-preview span {

  color: #789088;

  font-size: 12px;

}

.stock-preview strong {

  color: #16875b;

  font-size: 14px;

}


/* =========================
   TOTAL PREVIEW
========================= */

.total-preview {

  padding: 17px;

  margin-top: 8px;

  border-radius: 14px;

  background:
    linear-gradient(
      135deg,
      #e5f7ef,
      #f0faf6
    );

  border: 1px solid #d6eee3;

  display: flex;

  align-items: center;

  justify-content: space-between;

}

.total-preview span {

  display: block;

  color: #528270;

  font-size: 13px;

  font-weight: 600;

}

.total-preview small {

  display: block;

  color: #8aa197;

  font-size: 10px;

  margin-top: 3px;

}

.total-preview strong {

  color: #16875b;

  font-size: 20px;

}


/* =========================
   SIMPAN
========================= */

.save-button {

  --background: #16875b;

  --border-radius: 13px;

  height: 52px;

  margin-top: 22px;

  text-transform: none;

  font-size: 15px;

  font-weight: 700;

  --box-shadow:
    0 5px 12px
    rgba(22,135,91,0.20);

}


/* =========================
   RESPONSIVE
========================= */

@media (max-width: 600px) {

  .main-header ion-toolbar {

    padding: 6px 15px;

  }

  .page-header {

    padding: 20px 15px 15px;

    align-items: flex-start;

  }

  .page-header h1 {

    font-size: 22px;

  }

  .page-header p {

    font-size: 11px;

  }

  .title-icon {

    width: 45px;

    height: 45px;

    font-size: 21px;

  }

  .add-button {

    font-size: 11px;

    min-width: 130px;

  }

  .summary-card {

    margin-left: 15px;

    margin-right: 15px;

  }

  .search-wrapper {

    padding: 0 15px 15px;

  }

  .filter-button {

    min-width: 70px;

    font-size: 11px;

  }

  .transaction-count {

    margin-left: 15px;

    margin-right: 15px;

  }

  .transaction-list {

    padding-left: 15px;

    padding-right: 15px;

  }

  .transaction-card {

    padding: 12px;

  }

  .transaction-icon {

    width: 56px;

    height: 56px;

    min-width: 56px;

  }

  .transaction-total strong {

    font-size: 13px;

  }

  .count-label,
  .summary-label {

    display: none;

  }

}

</style>