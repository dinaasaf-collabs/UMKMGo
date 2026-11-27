<template>
  <ion-page>
    <ion-tabs>

      <!-- Area halaman -->
      <ion-router-outlet />

      <!-- Navigasi bawah -->
      <ion-tab-bar slot="bottom">

        <!-- BERANDA -->
        <ion-tab-button
          tab="dashboard"
          href="/dashboard"
        >
          <ion-icon :icon="homeOutline" />
          <ion-label>Beranda</ion-label>
        </ion-tab-button>

        <!-- PRODUK -->
        <ion-tab-button
          tab="products"
          href="/products"
        >
          <ion-icon :icon="cubeOutline" />
          <ion-label>Produk</ion-label>
        </ion-tab-button>

        <!-- PENJUALAN -->
        <ion-tab-button
          tab="transactions"
          href="/transactions"
        >
          <ion-icon :icon="cartOutline" />
          <ion-label>Penjualan</ion-label>
        </ion-tab-button>

        <!-- PROFIL -->
        <ion-tab-button
          tab="profile"
          href="/profile"
        >
          <ion-icon :icon="personOutline" />
          <ion-label>Profil</ion-label>
        </ion-tab-button>

      </ion-tab-bar>

    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonTabs,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel
} from '@ionic/vue'

import {
  homeOutline,
  cubeOutline,
  cartOutline,
  personOutline
} from 'ionicons/icons'
</script>

<style scoped>
/* =========================================
   NAVIGASI BAWAH
========================================= */

ion-tab-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;

  width: 100%;
  height: 68px;

  --background: #ffffff;
  --color: #7a8a84;
  --color-selected: #0a9f78;

  border-top: 1px solid #e5ebe8;

  box-shadow: 0 -3px 15px rgba(0, 0, 0, 0.08);

  padding-top: 5px;
  padding-bottom: env(safe-area-inset-bottom);

  z-index: 9999;
}

/* =========================================
   TOMBOL NAVIGASI
========================================= */

ion-tab-button {
  --color: #7a8a84;
  --color-selected: #0a9f78;

  min-height: 60px;

  font-size: 11px;
  font-weight: 500;

  margin: 0;
  padding: 0;
}

/* =========================================
   ICON
========================================= */

ion-tab-button ion-icon {
  font-size: 23px;
  margin-bottom: 3px;
}

/* =========================================
   LABEL
========================================= */

ion-tab-button ion-label {
  font-size: 11px;
  margin-top: 2px;
}

/* =========================================
   ITEM AKTIF
========================================= */

ion-tab-button.tab-selected {
  font-weight: 700;
}

/* =========================================
   AGAR TIDAK ADA NAVIGASI KIRI
========================================= */

ion-menu,
ion-split-pane {
  display: none !important;
}
</style>