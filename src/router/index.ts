
import { createRouter, createWebHistory } from '@ionic/vue-router'
import { RouteRecordRaw } from 'vue-router'

import MainTabsPage from '../views/MainTabsPage.vue'

import DashboardPage from '../views/DashboardPage.vue'
import ProductPage from '../views/ProductPage.vue'
import ProductDetailPage from '../views/ProductDetailPage.vue'
import TransactionPage from '../views/TransactionPage.vue'
import StatisticsPage from '../views/StatisticsPage.vue'
import ProfilePage from '../views/ProfilePage.vue'

const routes: Array<RouteRecordRaw> = [

  // =========================
  // HALAMAN AWAL
  // =========================
  {
    path: '/',
    redirect: '/dashboard'
  },

  // =========================
  // NAVIGASI UTAMA
  // =========================
  {
    path: '/',
    component: MainTabsPage,

    children: [

      {
        path: 'dashboard',
        name: 'Dashboard',
        component: DashboardPage
      },

      {
        path: 'products',
        name: 'Products',
        component: ProductPage
      },

      {
        path: 'transactions',
        name: 'Transactions',
        component: TransactionPage
      },

      {
        path: 'profile',
        name: 'Profile',
        component: ProfilePage
      }

    ]
  },

  // =========================
  // HALAMAN DETAIL
  // =========================

  {
    path: '/product-detail/:id',
    name: 'ProductDetail',
    component: ProductDetailPage
  },

  // =========================
  // STATISTIK
  // =========================

  {
    path: '/statistics',
    name: 'Statistics',
    component: StatisticsPage
  }

]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router