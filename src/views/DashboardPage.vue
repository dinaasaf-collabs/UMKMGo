
<template>
  <ion-page>
    <ion-content :fullscreen="true">

      <div class="dashboard-layout">

        <main class="main-content">

          <!-- =====================================================
               TOPBAR
          ====================================================== -->
          <header class="topbar">

            <div class="search-box">
              <ion-icon :icon="searchOutline" />

              <span>
                Cari produk, transaksi, atau menu...
              </span>
            </div>

            <div class="notification">
              <ion-icon :icon="notificationsOutline" />
              <span></span>
            </div>

          </header>


          <!-- =====================================================
               WELCOME
          ====================================================== -->
          <section class="welcome-banner">

            <div class="welcome-text">

              <p>
                Selamat datang 👋
              </p>

              <h1>
                Kelola UMKM dengan mudah
              </h1>

              <span>
                Kelola produk, stok, penjualan,
                dan transaksi dalam satu aplikasi.
              </span>

            </div>

            <div class="welcome-shop">

              <div class="cloud cloud-one"></div>

              <div class="cloud cloud-two"></div>

              <div class="shop-icon">
                🏪
              </div>

            </div>

          </section>


          <!-- =====================================================
               4 KARTU STATISTIK
          ====================================================== -->
          <section class="stats-grid">


            <!-- TOTAL PRODUK -->
            <div class="stat-card green">

              <div class="stat-icon">
                <ion-icon :icon="cubeOutline" />
              </div>

              <div class="stat-content">

                <span>
                  Total Produk
                </span>

                <strong>
                  {{ totalProduk }}
                </strong>

                <small>
                  Produk tersedia
                </small>

              </div>

            </div>


            <!-- TOTAL STOK -->
            <div class="stat-card orange">

              <div class="stat-icon">
                <ion-icon :icon="layersOutline" />
              </div>

              <div class="stat-content">

                <span>
                  Stok Barang
                </span>

                <strong>
                  {{ totalStok }}
                </strong>

                <small>
                  Total stok tersedia
                </small>

              </div>

            </div>


            <!-- TOTAL PENJUALAN -->
            <div class="stat-card blue">

              <div class="stat-icon">
                <ion-icon :icon="cashOutline" />
              </div>

              <div class="stat-content">

                <span>
                  Total Penjualan
                </span>

                <strong>
                  {{ formatRupiah(totalPenjualan) }}
                </strong>

                <small>
                  Total penjualan
                </small>

              </div>

            </div>


            <!-- TOTAL TRANSAKSI -->
            <div class="stat-card pink">

              <div class="stat-icon">
                <ion-icon :icon="cartOutline" />
              </div>

              <div class="stat-content">

                <span>
                  Transaksi
                </span>

                <strong>
                  {{ totalTransaksi }}
                </strong>

                <small>
                  Total transaksi
                </small>

              </div>

            </div>

          </section>


          <!-- =====================================================
               GRAFIK PENJUALAN
          ====================================================== -->
          <section class="sales-card">

            <div class="sales-header">

              <div>

                <h2>
                  Grafik Penjualan
                </h2>

                <p>
                  Ringkasan penjualan berdasarkan transaksi
                </p>

              </div>

              <button
                class="statistics-button"
                @click="goToStatistics"
              >
                Lihat Statistik
                <ion-icon :icon="arrowForwardOutline" />
              </button>

            </div>


            <!-- GRAFIK -->
            <div class="chart-container">

              <div class="chart-y-axis">

                <span>
                  {{ formatShortRupiah(chartMax) }}
                </span>

                <span>
                  {{ formatShortRupiah(chartMax * 0.75) }}
                </span>

                <span>
                  {{ formatShortRupiah(chartMax * 0.5) }}
                </span>

                <span>
                  {{ formatShortRupiah(chartMax * 0.25) }}
                </span>

                <span>
                  Rp 0
                </span>

              </div>


              <div class="chart-area">

                <!-- GARIS GRID -->
                <div class="grid-line line-one"></div>
                <div class="grid-line line-two"></div>
                <div class="grid-line line-three"></div>
                <div class="grid-line line-four"></div>
                <div class="grid-line line-five"></div>


                <!-- BAR GRAFIK -->
                <div
                  v-if="chartData.length > 0"
                  class="chart-bars"
                >

                  <div
                    v-for="item in chartData"
                    :key="item.label"
                    class="chart-column"
                  >

                    <div
                      class="chart-value"
                      :style="{
                        height:
                          getChartHeight(item.value) + '%'
                      }"
                    >
                      <span>
                        {{ formatShortRupiah(item.value) }}
                      </span>
                    </div>

                    <span class="chart-label">
                      {{ item.label }}
                    </span>

                  </div>

                </div>


                <!-- KALAU BELUM ADA DATA -->
                <div
                  v-else
                  class="empty-chart"
                >

                  <div class="empty-chart-icon">
                    📊
                  </div>

                  <strong>
                    Belum ada data penjualan
                  </strong>

                  <p>
                    Data grafik akan muncul setelah ada transaksi.
                  </p>

                </div>

              </div>

            </div>

          </section>


          <!-- =====================================================
               PRODUK STOK MENIPIS
          ====================================================== -->
          <section class="low-stock-card">

            <div class="low-stock-header">

              <div class="low-stock-title">

                <div class="warning-icon">
                  ⚠️
                </div>

                <div>

                  <h2>
                    Produk Stok Menipis
                  </h2>

                  <p>
                    Produk dengan stok 5 atau kurang
                  </p>

                </div>

              </div>


              <button
                class="see-products"
                @click="goToProducts"
              >

                Lihat Produk

                <ion-icon
                  :icon="arrowForwardOutline"
                />

              </button>

            </div>


            <!-- ADA PRODUK STOK MENIPIS -->
            <div
              v-if="lowStockProducts.length > 0"
              class="low-stock-list"
            >

              <div
                v-for="product in lowStockProducts"
                :key="product.id"
                class="low-stock-item"
              >

                <div class="product-icon">
                  📦
                </div>


                <div class="product-info">

                  <strong>

                    {{
                      product.name ||
                      product.nama ||
                      product.nama_produk ||
                      'Produk'
                    }}

                  </strong>

                  <small>

                    Kategori:

                    {{
                      product.category ||
                      product.kategori ||
                      '-'
                    }}

                  </small>

                </div>


                <div class="stock-warning">

                  <span>
                    Stok
                  </span>

                  <strong>
                    {{ Number(product.stok) }}
                  </strong>

                </div>

              </div>

            </div>


            <!-- TIDAK ADA STOK MENIPIS -->
            <div
              v-else
              class="empty-stock"
            >

              <div class="empty-icon">
                ✓
              </div>

              <div>

                <strong>
                  Semua stok masih aman
                </strong>

                <p>
                  Belum ada produk yang stoknya menipis.
                </p>

              </div>

            </div>

          </section>

        </main>

      </div>

    </ion-content>
  </ion-page>
</template>


<script setup lang="ts">

import {
  IonPage,
  IonContent,
  IonIcon,
  onIonViewWillEnter
} from '@ionic/vue'

import {
  cubeOutline,
  cartOutline,
  searchOutline,
  notificationsOutline,
  layersOutline,
  cashOutline,
  arrowForwardOutline
} from 'ionicons/icons'

import {
  ref
} from 'vue'

import {
  useRouter
} from 'vue-router'

import {
  getProducts,
  getSales
} from '@/services/api'


const router = useRouter()


/* =====================================================
   DATA DASHBOARD
===================================================== */

const totalProduk = ref(0)

const totalStok = ref(0)

const totalTransaksi = ref(0)

const totalPenjualan = ref(0)

const lowStockProducts =
  ref<any[]>([])


/* =====================================================
   DATA GRAFIK
===================================================== */

const chartData =
  ref<
    {
      label: string
      value: number
    }[]
  >([])


const chartMax = ref(100)


/* =====================================================
   LOAD DASHBOARD
===================================================== */

const loadDashboard = async () => {

  try {

    /* =================================================
       PRODUK
    ================================================= */

    const response =
      await getProducts()


    const products =
      Array.isArray(response)
        ? response
        : response.data ?? []


    /* TOTAL PRODUK */

    totalProduk.value =
      products.length


    /* TOTAL STOK */

    totalStok.value =
      products.reduce(
        (
          total: number,
          product: any
        ) => {

          return total +
            Number(
              product.stok || 0
            )

        },
        0
      )


    /* PRODUK STOK MENIPIS */

    lowStockProducts.value =
      products.filter(
        (product: any) =>
          Number(
            product.stok || 0
          ) <= 5
      )


    /* =================================================
       PENJUALAN
    ================================================= */

    const salesResponse =
      await getSales()


    const sales =
      Array.isArray(salesResponse)
        ? salesResponse
        : salesResponse.data ?? []


    /* TOTAL TRANSAKSI */

    totalTransaksi.value =
      sales.length


    /* =================================================
       TOTAL PENJUALAN
    ================================================= */

    totalPenjualan.value =
      sales.reduce(
        (
          total: number,
          sale: any
        ) => {

          const nilai =
            sale.total ??
            sale.total_harga ??
            sale.total_penjualan ??
            sale.harga_total ??
            0

          return total +
            Number(nilai)

        },
        0
      )


    /* =================================================
       DATA GRAFIK
    ================================================= */

    createChartData(sales)

  }

  catch (error) {

    console.error(
      'Gagal mengambil data dashboard:',
      error
    )

  }

}


/* =====================================================
   MEMBUAT DATA GRAFIK
===================================================== */

const createChartData =
  (sales: any[]) => {

    const grouped:
      Record<string, number> = {}


    sales.forEach(
      (sale: any) => {

        const nilai =
          Number(
            sale.total ??
            sale.total_harga ??
            sale.total_penjualan ??
            sale.harga_total ??
            0
          )


        /*
         * Mencari tanggal transaksi.
         * Disesuaikan dengan beberapa
         * kemungkinan nama field API.
         */

        const tanggal =
          sale.tanggal ??
          sale.tanggal_transaksi ??
          sale.created_at ??
          sale.date ??
          sale.tanggal_penjualan


        if (!tanggal) {
          return
        }


        const date =
          new Date(tanggal)


        if (
          isNaN(
            date.getTime()
          )
        ) {
          return
        }


        const label =
          date.toLocaleDateString(
            'id-ID',
            {
              day: '2-digit',
              month: 'short'
            }
          )


        grouped[label] =
          (grouped[label] || 0) +
          nilai

      }
    )


    const result =
      Object.entries(grouped)
        .map(
          ([label, value]) => ({
            label,
            value
          })
        )


    /*
     * Ambil maksimal 7 titik
     * terakhir agar grafik
     * tetap nyaman dilihat.
     */

    chartData.value =
      result.slice(-7)


    /*
     * Menentukan nilai maksimum
     * grafik.
     */

    const maximum =
      Math.max(
        ...chartData.value.map(
          item => item.value
        ),
        0
      )


    chartMax.value =
      maximum > 0
        ? maximum
        : 100

  }


/* =====================================================
   TINGGI BAR GRAFIK
===================================================== */

const getChartHeight =
  (value: number) => {

    if (
      !chartMax.value ||
      chartMax.value <= 0
    ) {
      return 0
    }


    const percentage =
      (
        value /
        chartMax.value
      ) * 100


    return Math.max(
      percentage,
      5
    )

  }


/* =====================================================
   FORMAT RUPIAH
===================================================== */

const formatRupiah =
  (value: number) => {

    if (!value) {
      return 'Rp 0'
    }


    return new Intl.NumberFormat(
      'id-ID',
      {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
      }
    ).format(value)

  }


/* =====================================================
   FORMAT RUPIAH SINGKAT
===================================================== */

const formatShortRupiah =
  (value: number) => {

    if (!value) {
      return 'Rp 0'
    }


    if (value >= 1000000) {

      return (
        'Rp ' +
        (
          value / 1000000
        ).toFixed(1) +
        ' Jt'
      )

    }


    if (value >= 1000) {

      return (
        'Rp ' +
        (
          value / 1000
        ).toFixed(0) +
        ' Rb'
      )

    }


    return (
      'Rp ' +
      Math.round(value)
    )

  }


/* =====================================================
   NAVIGASI
===================================================== */

const goToProducts = () => {

  router.push('/products')

}


const goToTransactions = () => {

  router.push('/transactions')

}


const goToStatistics = () => {

  router.push('/statistics')

}


const goToProfile = () => {

  router.push('/profile')

}


/* =====================================================
   LOAD SAAT HALAMAN DIBUKA
===================================================== */

onIonViewWillEnter(() => {

  loadDashboard()

})

</script>


<style scoped>

/* =====================================================
   GLOBAL
===================================================== */

* {
  box-sizing: border-box;
}


/* =====================================================
   DASHBOARD
===================================================== */

.dashboard-layout {

  min-height: 100vh;

  width: 100%;

  background: #f7faf9;

  color: #183b56;

  font-family:
    Arial,
    Helvetica,
    sans-serif;

}


/* =====================================================
   MAIN
===================================================== */

.main-content {

  width: 100%;

  padding:
    25px 28px 100px;

  min-width: 0;

}


/* =====================================================
   TOPBAR
===================================================== */

.topbar {

  display: flex;

  justify-content:
    space-between;

  align-items: center;

  gap: 20px;

  margin-bottom: 22px;

}


.search-box {

  width: min(
    650px,
    75%
  );

  height: 48px;

  border:
    1px solid #dcebe6;

  background: white;

  border-radius: 16px;

  display: flex;

  align-items: center;

  gap: 12px;

  padding:
    0 18px;

  color: #91a1a8;

  box-shadow:
    0 5px 20px
    rgba(
      37,
      80,
      65,
      0.04
    );

}


.search-box ion-icon {

  color: #0e9b74;

  font-size: 21px;

}


.notification {

  width: 42px;

  height: 42px;

  border-radius: 50%;

  display: flex;

  align-items: center;

  justify-content: center;

  position: relative;

  color: #315669;

}


.notification ion-icon {

  font-size: 24px;

}


.notification span {

  width: 8px;

  height: 8px;

  background: #ef6c69;

  border-radius: 50%;

  position: absolute;

  top: 7px;

  right: 8px;

  border:
    2px solid white;

}


/* =====================================================
   WELCOME
===================================================== */

.welcome-banner {

  position: relative;

  min-height: 180px;

  border-radius: 24px;

  overflow: hidden;

  background:
    linear-gradient(
      100deg,
      #dff4ed,
      #f5f5dc,
      #e5f5ef
    );

  padding:
    32px 30px;

  margin-bottom: 22px;

  border:
    1px solid #d6eae3;

}


.welcome-text {

  position: relative;

  z-index: 2;

}


.welcome-text p {

  margin:
    0 0 6px;

  color: #28715f;

  font-size: 17px;

}


.welcome-text h1 {

  margin:
    0 0 10px;

  font-size: 27px;

  color: #123d53;

}


.welcome-text span {

  color: #53716f;

  line-height: 1.6;

  font-size: 14px;

}


.welcome-shop {

  position: absolute;

  right: 13%;

  bottom: -10px;

  width: 270px;

  height: 160px;

  display: flex;

  align-items: center;

  justify-content: center;

}


.shop-icon {

  font-size: 105px;

  position: relative;

  z-index: 2;

}


.cloud {

  position: absolute;

  width: 100px;

  height: 45px;

  border-radius: 50px;

  background:
    rgba(
      255,
      255,
      255,
      0.6
    );

}


.cloud-one {

  top: 20px;

  left: 20px;

}


.cloud-two {

  top: 5px;

  right: 10px;

}


/* =====================================================
   4 STATISTIK CARD
===================================================== */

.stats-grid {

  display: grid;

  grid-template-columns:
    repeat(4, 1fr);

  gap: 18px;

  margin-bottom: 22px;

}


.stat-card {

  min-height: 140px;

  border-radius: 20px;

  padding: 20px;

  display: flex;

  gap: 14px;

  border:
    1px solid;

}


.stat-card.green {

  background: #f1fbf7;

  border-color: #c7eadc;

}


.stat-card.orange {

  background: #fff9ec;

  border-color: #f7e1b4;

}


.stat-card.blue {

  background: #f0f8ff;

  border-color: #c8e2f7;

}


.stat-card.pink {

  background: #fff5f5;

  border-color: #f5d2d5;

}


.stat-icon {

  width: 47px;

  height: 47px;

  border-radius: 50%;

  display: flex;

  align-items: center;

  justify-content: center;

  color: white;

  flex-shrink: 0;

  font-size: 22px;

}


.green .stat-icon {

  background: #38bd91;

}


.orange .stat-icon {

  background: #f3aa39;

}


.blue .stat-icon {

  background: #4ca5df;

}


.pink .stat-icon {

  background: #ef7b83;

}


.stat-content {

  display: flex;

  flex-direction: column;

  gap: 6px;

  min-width: 0;

}


.stat-content > span {

  font-size: 13px;

  color: #59717e;

}


.stat-content strong {

  font-size: 21px;

  color: #173e55;

  word-break: break-word;

}


.stat-content small {

  color: #16a579;

  font-size: 10px;

}


/* =====================================================
   GRAFIK PENJUALAN
===================================================== */

.sales-card {

  background: white;

  border:
    1px solid #e1ebe8;

  border-radius: 21px;

  padding: 22px;

  margin-bottom: 22px;

  box-shadow:
    0 7px 25px
    rgba(
      45,
      79,
      67,
      0.05
    );

}


.sales-header {

  display: flex;

  justify-content:
    space-between;

  align-items: center;

  gap: 15px;

  margin-bottom: 20px;

}


.sales-header h2 {

  margin: 0;

  font-size: 18px;

  color: #173d54;

}


.sales-header p {

  margin:
    5px 0 0;

  font-size: 11px;

  color: #899ba3;

}


.statistics-button {

  border: none;

  background: #e8f7f2;

  color: #0d8d6d;

  padding:
    9px 13px;

  border-radius: 10px;

  font-size: 11px;

  display: flex;

  align-items: center;

  gap: 5px;

  cursor: pointer;

}


/* =====================================================
   CHART
===================================================== */

.chart-container {

  display: flex;

  width: 100%;

  height: 280px;

}


.chart-y-axis {

  width: 65px;

  display: flex;

  flex-direction: column;

  justify-content:
    space-between;

  padding:
    4px 8px 28px 0;

  text-align: right;

  color: #8b9da4;

  font-size: 9px;

}


.chart-area {

  position: relative;

  flex: 1;

  height: 100%;

  border-left:
    1px solid #edf2f1;

  border-bottom:
    1px solid #edf2f1;

}


.grid-line {

  position: absolute;

  left: 0;

  right: 0;

  height: 1px;

  border-top:
    1px dashed #edf2f1;

}


.line-one {
  top: 0;
}


.line-two {
  top: 25%;
}


.line-three {
  top: 50%;
}


.line-four {
  top: 75%;
}


.line-five {
  bottom: 0;
}


.chart-bars {

  position: absolute;

  left: 15px;

  right: 15px;

  top: 10px;

  bottom: 0;

  display: flex;

  align-items: flex-end;

  justify-content:
    space-around;

  gap: 12px;

}


.chart-column {

  height: 100%;

  flex: 1;

  max-width: 80px;

  display: flex;

  flex-direction: column;

  justify-content: flex-end;

  align-items: center;

  position: relative;

}


.chart-value {

  width: 65%;

  min-height: 5px;

  max-width: 45px;

  border-radius:
    8px 8px 2px 2px;

  background:
    linear-gradient(
      180deg,
      #36bb90,
      #0a9f78
    );

  position: relative;

  transition:
    height 0.3s ease;

}


.chart-value span {

  position: absolute;

  left: 50%;

  transform:
    translateX(-50%);

  bottom:
    calc(100% + 6px);

  white-space: nowrap;

  font-size: 8px;

  color: #658079;

}


.chart-label {

  margin-top: 10px;

  font-size: 9px;

  color: #809399;

  white-space: nowrap;

}


.empty-chart {

  position: absolute;

  inset: 0;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;

  text-align: center;

}


.empty-chart-icon {

  font-size: 35px;

  margin-bottom: 8px;

}


.empty-chart strong {

  font-size: 13px;

  color: #52716a;

}


.empty-chart p {

  font-size: 10px;

  color: #9aa9ad;

  margin:
    5px 0 0;

}


/* =====================================================
   STOK MENIPIS
===================================================== */

.low-stock-card {

  background: white;

  border:
    1px solid #e1ebe8;

  border-radius: 21px;

  padding: 22px;

  margin-bottom: 20px;

  box-shadow:
    0 7px 25px
    rgba(
      45,
      79,
      67,
      0.05
    );

}


.low-stock-header {

  display: flex;

  align-items: center;

  justify-content:
    space-between;

  gap: 15px;

  margin-bottom: 18px;

}


.low-stock-title {

  display: flex;

  align-items: center;

  gap: 12px;

}


.warning-icon {

  width: 42px;

  height: 42px;

  border-radius: 12px;

  background: #fff4d8;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 21px;

}


.low-stock-title h2 {

  margin: 0;

  font-size: 18px;

  color: #173d54;

}


.low-stock-title p {

  margin:
    4px 0 0;

  font-size: 11px;

  color: #899ba3;

}


.see-products {

  border: none;

  background: transparent;

  color: #109875;

  font-size: 12px;

  display: flex;

  align-items: center;

  gap: 5px;

  cursor: pointer;

}


.low-stock-list {

  display: flex;

  flex-direction: column;

}


.low-stock-item {

  display: flex;

  align-items: center;

  gap: 13px;

  padding:
    13px 5px;

  border-bottom:
    1px solid #edf2f1;

}


.low-stock-item:last-child {

  border-bottom: none;

}


.product-icon {

  width: 42px;

  height: 42px;

  border-radius: 12px;

  background: #e4f7ef;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 20px;

}


.product-info {

  flex: 1;

  display: flex;

  flex-direction: column;

  gap: 4px;

  min-width: 0;

}


.product-info strong {

  font-size: 13px;

  color: #294e61;

}


.product-info small {

  font-size: 10px;

  color: #94a4ab;

}


.stock-warning {

  text-align: right;

  min-width: 60px;

}


.stock-warning span {

  display: block;

  font-size: 9px;

  color: #94a4ab;

}


.stock-warning strong {

  color: #e37b43;

  font-size: 16px;

}


.empty-stock {

  padding: 25px;

  background: #f3fbf8;

  border-radius: 15px;

  display: flex;

  align-items: center;

  gap: 15px;

}


.empty-icon {

  width: 42px;

  height: 42px;

  border-radius: 50%;

  background: #35b98e;

  color: white;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 22px;

  font-weight: bold;

}


.empty-stock strong {

  color: #28715f;

  font-size: 14px;

}


.empty-stock p {

  margin:
    4px 0 0;

  color: #80958f;

  font-size: 11px;

}


/* =====================================================
   RESPONSIVE
===================================================== */

@media (max-width: 1100px) {

  .stats-grid {

    grid-template-columns:
      repeat(2, 1fr);

  }

}


@media (max-width: 700px) {

  .main-content {

    padding:
      18px 16px 100px;

  }


  .topbar {

    gap: 10px;

  }


  .search-box {

    width: 100%;

  }


  .stats-grid {

    grid-template-columns:
      repeat(2, 1fr);

    gap: 10px;

  }


  .stat-card {

    padding: 14px;

    min-height: 115px;

  }


  .stat-icon {

    width: 40px;

    height: 40px;

    font-size: 18px;

  }


  .stat-content strong {

    font-size: 17px;

  }


  .welcome-shop {

    opacity: 0.35;

    right: 0;

  }


  .welcome-text h1 {

    font-size: 22px;

  }


  .sales-card {

    padding: 16px;

  }


  .sales-header {

    align-items:
      flex-start;

  }


  .statistics-button {

    white-space: nowrap;

  }


  .chart-container {

    height: 240px;

  }


  .low-stock-header {

    align-items:
      flex-start;

  }


  .see-products {

    white-space: nowrap;

  }

}


@media (max-width: 450px) {

  .main-content {

    padding:
      15px 12px 100px;

  }


  .stats-grid {

    grid-template-columns: 1fr 1fr;

  }


  .stat-card {

    gap: 8px;

    padding: 12px;

  }


  .stat-icon {

    width: 35px;

    height: 35px;

    font-size: 16px;

  }


  .stat-content > span {

    font-size: 11px;

  }


  .stat-content strong {

    font-size: 15px;

  }


  .stat-content small {

    font-size: 8px;

  }


  .welcome-banner {

    padding:
      25px 20px;

  }


  .welcome-text h1 {

    font-size: 20px;

  }


  .welcome-text span {

    font-size: 12px;

  }


  .welcome-shop {

    right: -50px;

    opacity: 0.2;

  }


  .sales-header {

    flex-direction: column;

  }


  .statistics-button {

    align-self:
      flex-start;

  }


  .chart-container {

    height: 220px;

  }

}

</style>
