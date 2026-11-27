
<template>
  <ion-page>

    <ion-header>
      <ion-toolbar>
        <ion-title>Detail Produk</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="detail-page">

      <!-- LOADING -->
      <div
        v-if="loading"
        class="loading-state"
      >
        <ion-spinner></ion-spinner>
        <p>Memuat detail produk...</p>
      </div>


      <!-- DETAIL PRODUK -->
      <div v-else>

        <div class="product-image">
          📦
        </div>

        <div class="detail-card">

          <div class="category">
            Produk UMKM
          </div>

          <h1>
            {{ product.name }}
          </h1>

          <div class="price">
            Rp {{ Number(product.price).toLocaleString('id-ID') }}
          </div>


          <!-- INFORMASI -->
          <div class="info-box">

            <div class="info-item">

              <span>
                Stok
              </span>

              <strong>
                {{ product.stock }}
              </strong>

            </div>


            <div class="info-item">

              <span>
                Status
              </span>

              <strong
                v-if="product.stock > 0"
                class="available"
              >
                Tersedia
              </strong>

              <strong
                v-else
                class="empty-stock"
              >
                Habis
              </strong>

            </div>

          </div>


          <!-- DESKRIPSI -->
          <div class="description">

            <h2>
              Deskripsi Produk
            </h2>

            <p>
              {{ product.description || 'Tidak ada deskripsi produk.' }}
            </p>

          </div>


          <!-- EDIT -->
          <ion-button
            expand="block"
            class="edit-button"
            @click="goToProducts"
          >
            ✏️ Edit Produk
          </ion-button>


          <!-- KEMBALI -->
          <ion-button
            expand="block"
            fill="outline"
            class="back-button"
            @click="goBack"
          >
            ← Kembali
          </ion-button>

        </div>

      </div>


      <!-- JIKA GAGAL -->
      <div
        v-if="!loading && errorMessage"
        class="error-state"
      >

        <div class="error-icon">
          ⚠️
        </div>

        <h2>
          Gagal memuat produk
        </h2>

        <p>
          {{ errorMessage }}
        </p>

        <ion-button
          @click="loadProduct"
          class="retry-button"
        >
          Coba Lagi
        </ion-button>

      </div>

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
  IonSpinner,
  onIonViewWillEnter
} from '@ionic/vue'

import {
  ref
} from 'vue'

import {
  useRoute,
  useRouter
} from 'vue-router'

import { getProductById } from '@/services/api'


/* =========================
   ROUTER
========================= */

const route = useRoute()

const router = useRouter()


/* =========================
   TIPE PRODUK
========================= */

interface Product {

  id: number

  name: string

  price: number

  stock: number

  description: string

}


/* =========================
   DATA PRODUK
========================= */

const product = ref<Product>({

  id: 0,

  name: 'Memuat produk...',

  price: 0,

  stock: 0,

  description: ''

})


/* =========================
   LOADING
========================= */

const loading = ref(true)


/* =========================
   ERROR
========================= */

const errorMessage = ref('')


/* =========================
   LOAD DETAIL PRODUK
========================= */

const loadProduct = async () => {

  try {

    loading.value = true

    errorMessage.value = ''


    /* Ambil ID dari URL */

    const id =
      Number(route.params.id)


    console.log(
      'ID produk:',
      id
    )


    if (!id) {

      throw new Error(
        'ID produk tidak ditemukan.'
      )

    }


    /* =========================
       AMBIL DARI INDEXEDDB
    ========================= */

    const result =
      await getProductById(id)

    console.log(
      'Detail produk dari IndexedDB:',
      result
    )


    /* =========================
       CEK DATA
    ========================= */

    if (
      !result.success ||
      !result.data
    ) {

      throw new Error(
        'Data produk tidak ditemukan.'
      )

    }


    const data =
      result.data


    /* =========================
       MASUKKAN DATA MYSQL
       KE DATA PRODUK
    ========================= */

    product.value = {

      id: Number(data.id),

      name:
        data.nama_produk || '',

      price:
        Number(data.harga) || 0,

      stock:
        Number(data.stok) || 0,

      description:
        data.deskripsi || ''

    }


    console.log(
      'Produk berhasil dimuat:',
      product.value
    )


  } catch (error) {

    console.error(
      'Gagal mengambil detail produk:',
      error
    )


    errorMessage.value =
      'Tidak dapat mengambil data produk dari server.'


  } finally {

    loading.value = false

  }

}


/* =========================
   SAAT HALAMAN DIBUKA
========================= */

onIonViewWillEnter(() => {

  console.log(
    'ProductDetailPage dibuka'
  )

  loadProduct()

})


/* =========================
   EDIT PRODUK
========================= */

const goToProducts = () => {

  router.push('/products')

}


/* =========================
   KEMBALI
========================= */

const goBack = () => {

  router.back()

}

</script>


<style scoped>

.detail-page {

  --background: #f5f7fa;

  padding: 20px;

}


/* =========================
   LOADING
========================= */

.loading-state {

  min-height: 70vh;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;

  color: #777;

}

.loading-state ion-spinner {

  width: 40px;

  height: 40px;

}

.loading-state p {

  margin-top: 15px;

  font-size: 14px;

}


/* =========================
   GAMBAR PRODUK
========================= */

.product-image {

  width: 120px;

  height: 120px;

  margin: 25px auto 20px;

  background: #eef4ff;

  border-radius: 30px;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 60px;

}


/* =========================
   CARD
========================= */

.detail-card {

  background: white;

  border-radius: 20px;

  padding: 25px 20px;

  box-shadow:
    0 4px 15px rgba(0, 0, 0, 0.06);

}


/* =========================
   KATEGORI
========================= */

.category {

  display: inline-block;

  background: #eef4ff;

  color: #2f6fed;

  padding: 6px 12px;

  border-radius: 20px;

  font-size: 12px;

  font-weight: 600;

}


/* =========================
   NAMA PRODUK
========================= */

.detail-card h1 {

  margin: 15px 0 8px;

  font-size: 26px;

  font-weight: 700;

  color: #222;

}


/* =========================
   HARGA
========================= */

.price {

  font-size: 24px;

  font-weight: 700;

  color: #2f6fed;

  margin-bottom: 25px;

}


/* =========================
   INFO
========================= */

.info-box {

  display: grid;

  grid-template-columns: 1fr 1fr;

  gap: 12px;

  margin-bottom: 25px;

}


.info-item {

  background: #f7f8fa;

  border-radius: 12px;

  padding: 15px;

}


.info-item span {

  display: block;

  color: #888;

  font-size: 13px;

  margin-bottom: 5px;

}


.info-item strong {

  font-size: 18px;

  color: #333;

}


.info-item .available {

  color: #2e9d5b;

  font-size: 15px;

}


.info-item .empty-stock {

  color: #e34b55;

  font-size: 15px;

}


/* =========================
   DESKRIPSI
========================= */

.description {

  margin-bottom: 25px;

}


.description h2 {

  font-size: 18px;

  margin-bottom: 8px;

  color: #222;

}


.description p {

  color: #777;

  font-size: 14px;

  line-height: 1.6;

}


/* =========================
   EDIT BUTTON
========================= */

.edit-button {

  height: 50px;

  --background: #2f6fed;

  --border-radius: 12px;

}


/* =========================
   BACK BUTTON
========================= */

.back-button {

  height: 50px;

  margin-top: 10px;

  --border-radius: 12px;

}


/* =========================
   ERROR
========================= */

.error-state {

  min-height: 70vh;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;

  text-align: center;

  padding: 30px;

}


.error-icon {

  font-size: 55px;

  margin-bottom: 10px;

}


.error-state h2 {

  color: #333;

  margin-bottom: 8px;

}


.error-state p {

  color: #777;

  font-size: 14px;

  max-width: 350px;

}


.retry-button {

  --background: #2f6fed;

  --border-radius: 12px;

  margin-top: 15px;

}

</style>
