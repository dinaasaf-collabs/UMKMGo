<template>
  <ion-page>

    <!-- HEADER -->
    <ion-header class="main-header">
      <ion-toolbar>

        <div class="header-content">

          <!-- TOMBOL KEMBALI -->
          <ion-button
            fill="clear"
            class="back-button"
            @click="router.push('/dashboard')"
          >
            ←
          </ion-button>

          <div class="brand">

            <div class="brand-icon">
              📦
            </div>

            <div>
              <div class="brand-title">
                UMKMGo
              </div>

              <div class="brand-subtitle">
                Kelola produk dengan mudah
              </div>
            </div>

          </div>

          <!-- TOMBOL TAMBAH -->
          <ion-button
            class="add-button"
            @click="openAddForm"
          >
            <span class="plus">＋</span>
            Tambah
          </ion-button>

        </div>

      </ion-toolbar>
    </ion-header>


    <!-- CONTENT -->
    <ion-content class="products-page">

      <!-- JUDUL -->
      <div class="page-header">

        <div>
          <h1>Produk</h1>

          <p>
            Kelola produk dan stok usaha Anda
          </p>
        </div>

        <div class="product-count">
          {{ filteredProducts.length }}
          <span>produk</span>
        </div>

      </div>


      <!-- SEARCH -->
      <div class="search-wrapper">

        <ion-searchbar
          v-model="search"
          placeholder="Cari nama atau kategori produk..."
          :debounce="300"
        />

      </div>


      <!-- LOADING -->
      <div
        v-if="loading"
        class="loading-box"
      >

        <ion-spinner></ion-spinner>

        <p>Memuat produk...</p>

      </div>


      <!-- DAFTAR PRODUK -->
      <div
        v-else
        class="product-list"
      >

        <div
          v-for="product in filteredProducts"
          :key="product.id"
          class="product-card"
          @click="openDetail(product.id)"
        >

          <!-- ICON -->
          <div class="product-icon">
            📦
          </div>


          <!-- INFORMASI -->
          <div class="product-info">

            <h2>
              {{ product.name }}
            </h2>

            <span class="category">
              {{ product.category }}
            </span>

            <div class="price">
              Rp {{ product.price.toLocaleString('id-ID') }}
            </div>

            <div class="stock-row">

              <span class="stock-label">
                Stok
              </span>

              <span
                class="stock"
                :class="{
                  low: product.stock <= 5,
                  empty: product.stock === 0
                }"
              >
                {{ product.stock }} unit
              </span>

            </div>

          </div>


          <!-- AKSI -->
          <div
            class="product-actions"
            @click.stop
          >

            <ion-button
              fill="clear"
              class="edit-button"
              @click="editProduct(product)"
            >
              ✏️
            </ion-button>

            <ion-button
              fill="clear"
              color="danger"
              class="delete-button"
              @click="deleteProduct(product.id)"
            >
              🗑️
            </ion-button>

          </div>

        </div>


        <!-- TIDAK ADA PRODUK -->
        <div
          v-if="filteredProducts.length === 0"
          class="empty-box"
        >

          <div class="empty-icon">
            📦
          </div>

          <h2>
            Belum ada produk
          </h2>

          <p>
            Tambahkan produk untuk mulai mengelola stok usaha Anda.
          </p>

          <ion-button
            class="empty-button"
            @click="openAddForm"
          >
            ＋ Tambah Produk
          </ion-button>

        </div>

      </div>


      <!-- MODAL TAMBAH / EDIT -->
      <ion-modal
        :is-open="showForm"
        @didDismiss="closeForm"
      >

        <ion-header class="modal-header">

          <ion-toolbar>

            <ion-title>
              {{
                editingId !== null
                  ? 'Edit Produk'
                  : 'Tambah Produk'
              }}
            </ion-title>

            <ion-buttons slot="end">

              <ion-button
                @click="closeForm"
              >
                Tutup
              </ion-button>

            </ion-buttons>

          </ion-toolbar>

        </ion-header>


        <ion-content class="form-content">

          <div class="form-container">

            <div class="form-title">

              <div class="form-icon">
                📦
              </div>

              <div>

                <h2>
                  {{
                    editingId !== null
                      ? 'Edit Produk'
                      : 'Produk Baru'
                  }}
                </h2>

                <p>
                  Lengkapi informasi produk
                </p>

              </div>

            </div>


            <!-- NAMA -->
            <ion-item class="form-item">

              <ion-label position="stacked">
                Nama Produk
              </ion-label>

              <ion-input
                v-model="form.name"
                placeholder="Contoh: Keripik Pisang"
              />

            </ion-item>


            <!-- KATEGORI -->
            <ion-item class="form-item">

              <ion-label position="stacked">
                Kategori
              </ion-label>

              <ion-input
                v-model="form.category"
                placeholder="Contoh: Makanan"
              />

            </ion-item>


            <!-- HARGA -->
            <ion-item class="form-item">

              <ion-label position="stacked">
                Harga
              </ion-label>

              <ion-input
                v-model="form.price"
                type="number"
                placeholder="Contoh: 15000"
              />

            </ion-item>


            <!-- STOK -->
            <ion-item class="form-item">

              <ion-label position="stacked">
                Stok
              </ion-label>

              <ion-input
                v-model="form.stock"
                type="number"
                placeholder="Contoh: 10"
              />

            </ion-item>


            <!-- TOMBOL SIMPAN -->
            <ion-button
              expand="block"
              class="save-button"
              @click="saveProduct"
            >

              {{
                editingId !== null
                  ? 'Simpan Perubahan'
                  : 'Tambah Produk'
              }}

            </ion-button>

          </div>

        </ion-content>

      </ion-modal>

    </ion-content>

  </ion-page>
</template>


<script setup lang="ts">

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
  IonSpinner,
  toastController,
  onIonViewWillEnter
} from '@ionic/vue'

import {
  computed,
  ref
} from 'vue'

import { useRouter } from 'vue-router'


/* =========================
   API
========================= */

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct as deleteProductApi
} from '@/services/api'


/* =========================
   ROUTER
========================= */

const router = useRouter()


/* =========================
   PRODUCT
========================= */

interface Product {

  id: number

  name: string

  category: string

  price: number

  stock: number

  description?: string

}


/* =========================
   DATA
========================= */

const products =
  ref<Product[]>([])

const loading =
  ref(false)

const search =
  ref('')


/* =========================
   FILTER
========================= */

const filteredProducts =
  computed(() => {

    const keyword =
      search.value
        .toLowerCase()
        .trim()

    return products.value.filter(

      product =>

        product.name
          .toLowerCase()
          .includes(keyword)

        ||

        product.category
          .toLowerCase()
          .includes(keyword)

    )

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

        duration: 3500,

        position: 'top',

        color

      })

    await toast.present()

  }


/* =========================
   LOAD PRODUCTS
========================= */

const loadProducts =
  async () => {

    try {

      loading.value = true

      console.log(
        'Mengambil data produk dari API...'
      )

      const result =
        await getProducts()

      console.log(
        'Hasil API Produk:',
        result
      )

      const data =
        result?.data || []

      products.value =
        data.map(
          (product: any) => ({

            id:
              Number(product.id),

            name:
              product.nama_produk || '',

            category:
              product.deskripsi || 'Produk',

            price:
              Number(product.harga || 0),

            stock:
              Number(product.stok || 0),

            description:
              product.deskripsi || ''

          })
        )

      console.log(
        'Produk berhasil dimuat:',
        products.value
      )

    } catch (error) {

      console.error(
        'ERROR API PRODUK:',
        error
      )

      let message =
        'Tidak dapat terhubung ke server.'

      if (
        error instanceof Error
      ) {

        message =
          error.message

      }

      await showToast(
        `API ERROR: ${message}`,
        'danger'
      )

    } finally {

      loading.value = false

    }

  }


/* =========================
   DETAIL
========================= */

const openDetail =
  (id: number) => {

    router.push(
      `/product-detail/${id}`
    )

  }


/* =========================
   FORM
========================= */

const showForm =
  ref(false)

const editingId =
  ref<number | null>(null)


const form =
  ref({

    name: '',

    category: '',

    price: 0,

    stock: 0

  })


/* =========================
   TAMBAH
========================= */

const openAddForm =
  () => {

    editingId.value = null

    form.value = {

      name: '',

      category: '',

      price: 0,

      stock: 0

    }

    showForm.value = true

  }


/* =========================
   TUTUP
========================= */

const closeForm =
  () => {

    showForm.value = false

  }


/* =========================
   EDIT
========================= */

const editProduct =
  (
    product: Product
  ) => {

    editingId.value =
      product.id

    form.value = {

      name:
        product.name,

      category:
        product.category,

      price:
        Number(product.price),

      stock:
        Number(product.stock)

    }

    showForm.value = true

  }


/* =========================
   DELETE
========================= */

const deleteProduct =
  async (
    id: number
  ) => {

    try {

      console.log(
        'Menghapus produk ID:',
        id
      )

      await deleteProductApi(id)

      await loadProducts()

      await showToast(
        'Produk berhasil dihapus.',
        'success'
      )

    } catch (error) {

      console.error(
        'Gagal menghapus produk:',
        error
      )

      const message =
        error instanceof Error
          ? error.message
          : String(error)

      await showToast(
        `Gagal menghapus: ${message}`,
        'danger'
      )

    }

  }


/* =========================
   SAVE
========================= */

const saveProduct =
  async () => {

    if (

      !form.value.name.trim()

      ||

      !form.value.category.trim()

      ||

      Number(form.value.price) <= 0

      ||

      Number(form.value.stock) < 0

    ) {

      await showToast(
        'Silakan isi data produk dengan lengkap.',
        'danger'
      )

      return

    }


    try {

      const payload = {

        nama_produk:
          form.value.name.trim(),

        deskripsi:
          form.value.category.trim(),

        harga:
          Number(form.value.price),

        stok:
          Number(form.value.stock)

      }


      /* =====================
         EDIT
      ===================== */

      if (
        editingId.value !== null
      ) {

        console.log(
          'Mengubah produk ID:',
          editingId.value
        )

        await updateProduct(
          editingId.value,
          payload
        )

        await showToast(
          'Produk berhasil diperbarui.',
          'success'
        )

      }


      /* =====================
         TAMBAH
      ===================== */

      else {

        console.log(
          'Menambahkan produk:',
          payload
        )

        await createProduct(
          payload
        )

        await showToast(
          'Produk berhasil ditambahkan.',
          'success'
        )

      }


      closeForm()

      await loadProducts()


    } catch (error) {

      console.error(
        'Gagal menyimpan produk:',
        error
      )

      const message =
        error instanceof Error
          ? error.message
          : String(error)

      await showToast(
        `Gagal menyimpan: ${message}`,
        'danger'
      )

    }

  }


/* =========================
   INITIAL LOAD
========================= */

onIonViewWillEnter(
  async () => {

    await loadProducts()

  }
)

</script>


<style scoped>

.products-page {
  --background: #f6faf8;
}


/* =========================
   HEADER
========================= */

.main-header ion-toolbar {
  --background: #16875b;
  --color: white;
  padding: 8px 18px;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 8px;
}

.back-button {
  --color: white;

  width: 40px;
  height: 40px;

  margin: 0;

  font-size: 28px;
  font-weight: 700;
}

.brand {
  display: flex;
  align-items: center;
  gap: 11px;

  flex: 1;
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
  font-size: 20px;
  font-weight: 800;
}

.brand-subtitle {
  color: rgba(255,255,255,0.82);
  font-size: 11px;
  margin-top: 2px;
}


/* =========================
   TAMBAH
========================= */

.add-button {
  --background: white;
  --color: #16875b;
  --border-radius: 11px;

  font-weight: 700;
  text-transform: none;
}

.plus {
  font-size: 18px;
  margin-right: 4px;
}


/* =========================
   JUDUL
========================= */

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 24px 20px 14px;
}

.page-header h1 {
  margin: 0;

  color: #17352a;

  font-size: 27px;
  font-weight: 800;
}

.page-header p {
  margin: 5px 0 0;

  color: #789088;

  font-size: 13px;
}

.product-count {
  background: #e3f5ed;

  color: #16875b;

  border-radius: 13px;

  padding: 10px 13px;

  font-size: 18px;

  font-weight: 800;
}

.product-count span {
  font-size: 10px;
  font-weight: 600;
}


/* =========================
   SEARCH
========================= */

.search-wrapper {
  padding: 0 20px 18px;
}

.search-wrapper ion-searchbar {
  --background: white;

  --border-radius: 14px;

  --box-shadow:
    0 3px 12px
    rgba(30,80,60,0.07);

  padding: 0;
}


/* =========================
   LIST
========================= */

.product-list {
  padding: 0 20px 30px;
}


/* =========================
   CARD
========================= */

.product-card {
  display: flex;

  align-items: center;

  gap: 13px;

  background: white;

  border: 1px solid #e4eee9;

  border-radius: 17px;

  padding: 14px;

  margin-bottom: 13px;

  box-shadow:
    0 4px 14px
    rgba(30,80,60,0.06);

  cursor: pointer;

  transition:
    transform 0.15s ease;
}

.product-card:active {
  transform: scale(0.98);
}


/* =========================
   ICON
========================= */

.product-icon {
  width: 58px;
  height: 58px;

  min-width: 58px;

  border-radius: 15px;

  background:
    linear-gradient(
      135deg,
      #e6f6ee,
      #d8eee4
    );

  display: flex;

  align-items: center;
  justify-content: center;

  font-size: 27px;
}


/* =========================
   INFO
========================= */

.product-info {
  flex: 1;
  min-width: 0;
}

.product-info h2 {
  margin: 0 0 4px;

  color: #17352a;

  font-size: 16px;

  font-weight: 800;

  white-space: nowrap;

  overflow: hidden;

  text-overflow: ellipsis;
}

.category {
  display: inline-block;

  padding: 3px 8px;

  border-radius: 20px;

  background: #edf8f3;

  color: #4d816d;

  font-size: 10px;

  margin-bottom: 6px;
}

.price {
  color: #16875b;

  font-size: 15px;

  font-weight: 800;
}

.stock-row {
  display: flex;

  align-items: center;

  gap: 6px;

  margin-top: 4px;
}

.stock-label {
  color: #8a9d95;

  font-size: 11px;
}

.stock {
  color: #16875b;

  font-size: 11px;

  font-weight: 700;
}

.stock.low {
  color: #d88b21;
}

.stock.empty {
  color: #e34b55;
}


/* =========================
   ACTION
========================= */

.product-actions {
  display: flex;

  align-items: center;
}

.edit-button,
.delete-button {
  width: 36px;
  height: 36px;

  margin: 0;
}


/* =========================
   LOADING
========================= */

.loading-box {
  display: flex;

  flex-direction: column;

  align-items: center;
  justify-content: center;

  padding: 70px 20px;

  color: #789088;
}

.loading-box ion-spinner {
  width: 35px;
  height: 35px;
}

.loading-box p {
  margin-top: 12px;

  font-size: 13px;
}


/* =========================
   EMPTY
========================= */

.empty-box {
  text-align: center;

  background: white;

  border: 1px solid #e4eee9;

  border-radius: 18px;

  padding: 45px 20px;

  margin-top: 10px;
}

.empty-icon {
  font-size: 48px;

  margin-bottom: 8px;
}

.empty-box h2 {
  margin: 0;

  color: #244237;

  font-size: 19px;
}

.empty-box p {
  color: #81948c;

  font-size: 13px;

  line-height: 1.5;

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

.form-content {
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
   FORM ITEM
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
   SAVE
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
   MOBILE
========================= */

@media (max-width: 600px) {

  .main-header ion-toolbar {
    padding: 7px 12px;
  }

  .brand-title {
    font-size: 18px;
  }

  .brand-subtitle {
    font-size: 10px;
  }

  .add-button {
    font-size: 11px;
  }

  .page-header {
    padding:
      20px 15px 14px;
  }

  .page-header h1 {
    font-size: 23px;
  }

  .search-wrapper {
    padding:
      0 15px 16px;
  }

  .product-list {
    padding:
      0 15px 25px;
  }

  .product-card {
    padding: 12px;

    gap: 10px;
  }

  .product-icon {
    width: 52px;
    height: 52px;
    min-width: 52px;

    font-size: 24px;
  }

  .product-info h2 {
    font-size: 15px;
  }

  .price {
    font-size: 14px;
  }

  .edit-button,
  .delete-button {
    width: 32px;
    height: 32px;
  }

  .back-button {
    width: 36px;
    height: 36px;
    font-size: 25px;
  }

}

</style>