<template>
  <ion-page>

    <!-- HEADER -->
    <ion-header class="main-header">
      <ion-toolbar>

        <ion-buttons slot="start">
          <ion-button
            class="back-button"
            @click="router.push('/dashboard')"
          >
            ←
          </ion-button>
        </ion-buttons>

        <ion-title>
          Statistik
        </ion-title>

      </ion-toolbar>
    </ion-header>


    <!-- CONTENT -->
    <ion-content class="statistics-page">

      <!-- JUDUL -->
      <div class="page-header">

        <div class="title-section">

          <div class="title-icon">
            📊
          </div>

          <div>

            <h1>
              Statistik Penjualan
            </h1>

            <p>
              Lihat perkembangan penjualan usaha Anda
            </p>

          </div>

        </div>

      </div>


      <!-- LOADING -->
      <div
        v-if="loading"
        class="loading-box"
      >

        <ion-spinner></ion-spinner>

        <p>
          Memuat statistik...
        </p>

      </div>


      <!-- ISI STATISTIK -->
      <div v-else>

        <!-- RINGKASAN -->
        <div class="summary-grid">

          <!-- TOTAL PENJUALAN -->
          <div class="summary-card">

            <div class="summary-top">

              <div class="summary-icon">
                💰
              </div>

              <div class="summary-badge">
                PENJUALAN
              </div>

            </div>

            <span class="summary-label">
              Total Penjualan
            </span>

            <strong>
              Rp {{ totalSales.toLocaleString('id-ID') }}
            </strong>

            <small>
              Semua transaksi
            </small>

          </div>


          <!-- TRANSAKSI -->
          <div class="summary-card">

            <div class="summary-top">

              <div class="summary-icon">
                🧾
              </div>

              <div class="summary-badge">
                TRANSAKSI
              </div>

            </div>

            <span class="summary-label">
              Total Transaksi
            </span>

            <strong>
              {{ totalTransactions }}
            </strong>

            <small>
              Transaksi tercatat
            </small>

          </div>


          <!-- PRODUK TERJUAL -->
          <div class="summary-card">

            <div class="summary-top">

              <div class="summary-icon">
                📦
              </div>

              <div class="summary-badge">
                PRODUK
              </div>

            </div>

            <span class="summary-label">
              Produk Terjual
            </span>

            <strong>
              {{ totalProductsSold }}
            </strong>

            <small>
              Total unit terjual
            </small>

          </div>


          <!-- PRODUK TERLARIS -->
          <div class="summary-card">

            <div class="summary-top">

              <div class="summary-icon">
                🏆
              </div>

              <div class="summary-badge">
                TERLARIS
              </div>

            </div>

            <span class="summary-label">
              Produk Terlaris
            </span>

            <strong class="best-name">
              {{ bestProduct }}
            </strong>

            <small>
              Berdasarkan jumlah terjual
            </small>

          </div>

        </div>


        <!-- GRAFIK -->
        <div class="chart-card">

          <div class="section-header">

            <div>

              <h2>
                Penjualan Minggu Ini
              </h2>

              <p>
                Jumlah transaksi berdasarkan hari
              </p>

            </div>

            <div class="section-icon">
              📈
            </div>

          </div>


          <div class="chart">

            <div
              v-for="item in weeklySales"
              :key="item.day"
              class="bar-container"
            >

              <div class="bar-value">
                {{ item.total > 0
                  ? 'Rp ' + formatShortMoney(item.total)
                  : ''
                }}
              </div>

              <div
                class="bar"
                :style="{
                  height: getBarHeight(item.total)
                }"
              ></div>

              <span>
                {{ item.day }}
              </span>

            </div>

          </div>

        </div>


        <!-- PRODUK TERLARIS -->
        <div class="product-card">

          <div class="section-header">

            <div>

              <h2>
                Produk Terlaris
              </h2>

              <p>
                Berdasarkan jumlah produk terjual
              </p>

            </div>

            <div class="section-icon">
              🏆
            </div>

          </div>


          <!-- KOSONG -->
          <div
            v-if="bestProducts.length === 0"
            class="empty-product"
          >

            Belum ada transaksi.

          </div>


          <!-- DAFTAR -->
          <div
            v-for="product in bestProducts"
            :key="product.name"
            class="best-product"
          >

            <div class="rank">
              {{ product.rank }}
            </div>

            <div class="best-product-info">

              <h3>
                {{ product.name }}
              </h3>

              <span>
                {{ product.sold }} produk terjual
              </span>

            </div>

            <strong>
              Rp {{ product.total.toLocaleString('id-ID') }}
            </strong>

          </div>

        </div>


        <!-- INFORMASI -->
        <div class="info-card">

          <div class="info-icon">
            💡
          </div>

          <div>

            <h3>
              Informasi
            </h3>

            <p>
              Statistik ini mengambil data langsung
              dari transaksi yang tersimpan di server.
              Setiap transaksi baru akan memperbarui
              statistik secara otomatis.
            </p>

          </div>

        </div>

      </div>

    </ion-content>

  </ion-page>
</template>


<script setup lang="ts">

import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonTitle,
  IonSpinner,
  toastController,
  onIonViewWillEnter
} from '@ionic/vue'

import {
  computed,
  ref
} from 'vue'

import { useRouter } from 'vue-router'


/* ==========================================
   ROUTER
========================================== */

const router = useRouter()


/* ==========================================
   INDEXEDDB API
========================================== */

import { getSales } from '@/services/api'


/* ==========================================
   INTERFACE
========================================== */

interface Sale {

  id: number

  product_id: number

  quantity: number

  total: number

  date: string

  product: string

}


interface WeeklySale {

  day: string

  total: number

}


/* ==========================================
   DATA
========================================== */

const sales =
  ref<Sale[]>([])


const loading =
  ref(false)


/* ==========================================
   TOAST
========================================== */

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


/* ==========================================
   LOAD SALES
========================================== */

const loadSales =
  async () => {

    try {

      loading.value = true


      const result =
        await getSales()

      console.log(
        'Data statistik dari IndexedDB:',
        result
      )

      const data =
        result.data || []


      sales.value =
        data.map(
          (sale: any) => ({

            id:
              Number(sale.id),

            product_id:
              Number(sale.product_id),

            quantity:
              Number(
                sale.jumlah || 0
              ),

            total:
              Number(
                sale.total_harga || 0
              ),

            date:
              sale.created_at || '',

            product:
              sale.product?.nama_produk ||
              `Produk #${sale.product_id}`

          })
        )


      console.log(
        'Data sales berhasil:',
        sales.value
      )


    } catch (error) {

      console.error(
        'Gagal mengambil data statistik:',
        error
      )


      await showToast(
        'Gagal mengambil data statistik dari server.',
        'danger'
      )


    } finally {

      loading.value = false

    }

  }


/* ==========================================
   TOTAL PENJUALAN
========================================== */

const totalSales =
  computed(() => {

    return sales.value.reduce(

      (total, sale) =>

        total +
        Number(sale.total),

      0

    )

  })


/* ==========================================
   TOTAL TRANSAKSI
========================================== */

const totalTransactions =
  computed(() => {

    return sales.value.length

  })


/* ==========================================
   TOTAL PRODUK TERJUAL
========================================== */

const totalProductsSold =
  computed(() => {

    return sales.value.reduce(

      (total, sale) =>

        total +
        Number(sale.quantity),

      0

    )

  })


/* ==========================================
   PENJUALAN PER PRODUK
========================================== */

const productSales =
  computed(() => {

    const result:
      Record<
        string,
        {
          sold: number
          total: number
        }
      > = {}


    sales.value.forEach(
      (sale) => {

        const name =
          sale.product


        if (!result[name]) {

          result[name] = {

            sold: 0,

            total: 0

          }

        }


        result[name].sold +=
          Number(sale.quantity)


        result[name].total +=
          Number(sale.total)

      }
    )


    return result

  })


/* ==========================================
   PRODUK TERLARIS
========================================== */

const bestProduct =
  computed(() => {

    const entries =
      Object.entries(
        productSales.value
      )


    if (
      entries.length === 0
    ) {

      return '-'

    }


    entries.sort(
      (a, b) =>
        b[1].sold -
        a[1].sold
    )


    return entries[0][0]

  })


/* ==========================================
   TOP 3 PRODUK
========================================== */

const bestProducts =
  computed(() => {

    const entries =
      Object.entries(
        productSales.value
      )


    entries.sort(
      (a, b) =>
        b[1].sold -
        a[1].sold
    )


    return entries
      .slice(0, 3)
      .map(
        (item, index) => ({

          rank:
            index + 1,

          name:
            item[0],

          sold:
            item[1].sold,

          total:
            item[1].total

        })
      )

  })


/* ==========================================
   PENJUALAN MINGGUAN
========================================== */

const weeklySales =
  computed<WeeklySale[]>(() => {

    const days = [

      {
        key: 1,
        day: 'Sen'
      },

      {
        key: 2,
        day: 'Sel'
      },

      {
        key: 3,
        day: 'Rab'
      },

      {
        key: 4,
        day: 'Kam'
      },

      {
        key: 5,
        day: 'Jum'
      },

      {
        key: 6,
        day: 'Sab'
      },

      {
        key: 0,
        day: 'Min'
      }

    ]


    return days.map(
      (item) => {

        const total =
          sales.value.reduce(

            (sum, sale) => {

              if (!sale.date) {

                return sum

              }


              const date =
                new Date(
                  sale.date
                )


              const day =
                date.getDay()


              if (
                day === item.key
              ) {

                return (
                  sum +
                  Number(
                    sale.total
                  )
                )

              }


              return sum

            },

            0

          )


        return {

          day:
            item.day,

          total

        }

      }
    )

  })


/* ==========================================
   NILAI BAR GRAFIK
========================================== */

const maxWeeklySales =
  computed(() => {

    return Math.max(

      ...weeklySales.value.map(
        item => item.total
      ),

      1

    )

  })


const getBarHeight =
  (
    total: number
  ) => {

    if (total <= 0) {

      return '20px'

    }


    const percentage =
      (
        total /
        maxWeeklySales.value
      ) * 100


    return `${Math.max(
      percentage,
      12
    )}%`

  }


/* ==========================================
   FORMAT UANG SINGKAT
========================================== */

const formatShortMoney =
  (
    value: number
  ) => {

    if (
      value >= 1000000
    ) {

      return (
        value / 1000000
      ).toFixed(1) + ' Jt'

    }


    if (
      value >= 1000
    ) {

      return (
        value / 1000
      ).toFixed(0) + ' Rb'

    }


    return value.toLocaleString(
      'id-ID'
    )

  }


/* ==========================================
   INITIAL LOAD
========================================== */

onIonViewWillEnter(
  async () => {

    await loadSales()

  }
)

</script>


<style scoped>

.statistics-page {
  --background: #f6faf8;
}


/* ==========================================
   HEADER
========================================== */

.main-header ion-toolbar {

  --background: #16875b;

  --color: white;

  min-height: 72px;

  padding: 8px 22px;

}


.main-header ion-button {

  --color: white;

}


.back-button {

  font-size: 28px;

  font-weight: 700;

}


.main-header ion-title {

  color: white;

  font-size: 21px;

  font-weight: 800;

}


/* ==========================================
   JUDUL
========================================== */

.page-header {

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


/* ==========================================
   SUMMARY
========================================== */

.summary-grid {

  display: grid;

  grid-template-columns: 1fr 1fr;

  gap: 15px;

  padding: 0 22px;

  margin-bottom: 20px;

}


.summary-card {

  min-height: 145px;

  padding: 17px;

  border-radius: 17px;

  background: white;

  border: 1px solid #e4eee9;

  box-shadow:
    0 4px 14px
    rgba(30,80,60,0.06);

}


.summary-top {

  display: flex;

  align-items: center;

  justify-content: space-between;

  margin-bottom: 13px;

}


.summary-icon {

  width: 44px;

  height: 44px;

  border-radius: 13px;

  background: #e5f7ef;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 22px;

}


.summary-badge {

  padding: 5px 8px;

  border-radius: 20px;

  background: #e8f7f0;

  color: #16875b;

  font-size: 9px;

  font-weight: 700;

}


.summary-label {

  display: block;

  color: #789088;

  font-size: 12px;

}


.summary-card strong {

  display: block;

  color: #16875b;

  font-size: 21px;

  font-weight: 800;

  margin-top: 5px;

}


.summary-card small {

  display: block;

  color: #91a39c;

  font-size: 10px;

  margin-top: 4px;

}


.best-name {

  white-space: nowrap;

  overflow: hidden;

  text-overflow: ellipsis;

}


/* ==========================================
   GRAFIK
========================================== */

.chart-card {

  margin: 0 22px 20px;

  padding: 20px;

  border-radius: 18px;

  background: white;

  border: 1px solid #e4eee9;

  box-shadow:
    0 4px 14px
    rgba(30,80,60,0.06);

}


.section-header {

  display: flex;

  align-items: center;

  justify-content: space-between;

}


.section-header h2 {

  margin: 0;

  color: #17352a;

  font-size: 19px;

  font-weight: 750;

}


.section-header p {

  margin: 5px 0 0;

  color: #81948c;

  font-size: 12px;

}


.section-icon {

  width: 43px;

  height: 43px;

  border-radius: 13px;

  background: #e8f7f0;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 21px;

}


/* ==========================================
   CHART
========================================== */

.chart {

  height: 210px;

  margin-top: 22px;

  display: flex;

  align-items: flex-end;

  justify-content: space-around;

  gap: 10px;

  border-bottom: 1px solid #dce8e2;

}


.bar-container {

  height: 100%;

  flex: 1;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: flex-end;

  gap: 7px;

}


.bar {

  width: 30px;

  max-height: 165px;

  min-height: 20px;

  background:
    linear-gradient(
      to top,
      #16875b,
      #39b47f
    );

  border-radius: 9px 9px 2px 2px;

  transition:
    height 0.3s ease;

}


.bar-value {

  font-size: 9px;

  color: #6e8b7e;

  min-height: 10px;

  text-align: center;

}


.bar-container span {

  color: #81948c;

  font-size: 11px;

  margin-bottom: 6px;

}


/* ==========================================
   PRODUK TERLARIS
========================================== */

.product-card {

  margin: 0 22px 20px;

  padding: 20px;

  border-radius: 18px;

  background: white;

  border: 1px solid #e4eee9;

  box-shadow:
    0 4px 14px
    rgba(30,80,60,0.06);

}


.best-product {

  display: flex;

  align-items: center;

  gap: 12px;

  padding: 14px 0;

  border-bottom: 1px solid #edf2ef;

}


.best-product:last-child {

  border-bottom: none;

}


.rank {

  width: 38px;

  height: 38px;

  min-width: 38px;

  border-radius: 11px;

  background: #e5f7ef;

  color: #16875b;

  display: flex;

  align-items: center;

  justify-content: center;

  font-weight: 800;

}


.best-product-info {

  flex: 1;

}


.best-product-info h3 {

  margin: 0;

  color: #17352a;

  font-size: 15px;

  font-weight: 700;

}


.best-product-info span {

  display: block;

  color: #81948c;

  font-size: 11px;

  margin-top: 4px;

}


.best-product > strong {

  color: #16875b;

  font-size: 13px;

  white-space: nowrap;

}


.empty-product {

  padding: 20px 0;

  color: #81948c;

  text-align: center;

  font-size: 13px;

}


/* ==========================================
   INFORMASI
========================================== */

.info-card {

  margin: 0 22px 25px;

  padding: 18px;

  border-radius: 17px;

  background: #e8f7f0;

  border: 1px solid #d5eee2;

  display: flex;

  gap: 13px;

}


.info-icon {

  width: 42px;

  height: 42px;

  min-width: 42px;

  border-radius: 12px;

  background: white;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 21px;

}


.info-card h3 {

  margin: 0 0 5px;

  color: #17352a;

  font-size: 15px;

}


.info-card p {

  margin: 0;

  color: #668278;

  font-size: 11px;

  line-height: 1.6;

}


/* ==========================================
   LOADING
========================================== */

.loading-box {

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;

  padding: 80px 20px;

  color: #789088;

}


.loading-box ion-spinner {

  width: 38px;

  height: 38px;

}


.loading-box p {

  margin-top: 12px;

  font-size: 13px;

}


/* ==========================================
   MOBILE
========================================== */

@media (max-width: 600px) {

  .main-header ion-toolbar {

    padding: 6px 15px;

  }


  .page-header {

    padding: 20px 15px 15px;

  }


  .page-header h1 {

    font-size: 22px;

  }


  .page-header p {

    font-size: 11px;

  }


  .summary-grid {

    padding: 0 15px;

    gap: 10px;

  }


  .summary-card {

    min-height: 130px;

    padding: 13px;

  }


  .summary-card strong {

    font-size: 17px;

  }


  .summary-badge {

    display: none;

  }


  .chart-card {

    margin-left: 15px;

    margin-right: 15px;

    padding: 16px;

  }


  .chart {

    height: 190px;

  }


  .bar {

    width: 22px;

  }


  .product-card {

    margin-left: 15px;

    margin-right: 15px;

    padding: 16px;

  }


  .best-product > strong {

    font-size: 11px;

  }


  .info-card {

    margin-left: 15px;

    margin-right: 15px;

  }

}

</style>