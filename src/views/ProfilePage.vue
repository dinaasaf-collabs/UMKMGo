<template>
  <ion-page>

    <!-- HEADER -->
    <ion-header class="main-header">

      <ion-toolbar>

        <ion-buttons slot="start">

          <ion-button @click="backToDashboard">
            ←
          </ion-button>

        </ion-buttons>

        <ion-title>
          Profil
        </ion-title>

      </ion-toolbar>

    </ion-header>


    <!-- ISI -->
    <ion-content class="profile-page">

      <!-- PROFIL -->
      <div class="profile-header">

        <div class="avatar">
          👤
        </div>

        <h1>{{ profile.name }}</h1>

        <p>Pengelola UMKM</p>

      </div>


      <!-- INFORMASI AKUN -->
      <div class="profile-card">

        <h2>Informasi Akun</h2>


        <!-- NAMA -->
        <div class="profile-item">

          <div class="item-icon">
            👤
          </div>

          <div class="item-content">

            <span>Nama</span>

            <strong>
              {{ profile.name }}
            </strong>

          </div>

        </div>


        <!-- EMAIL -->
        <div class="profile-item">

          <div class="item-icon">
            📧
          </div>

          <div class="item-content">

            <span>Email</span>

            <strong>
              {{ profile.email }}
            </strong>

          </div>

        </div>


        <!-- NAMA USAHA -->
        <div class="profile-item">

          <div class="item-icon">
            🏪
          </div>

          <div class="item-content">

            <span>Nama Usaha</span>

            <strong>
              {{ profile.business }}
            </strong>

          </div>

        </div>


        <!-- LOKASI -->
        <div class="profile-item">

          <div class="item-icon">
            📍
          </div>

          <div class="item-content">

            <span>Lokasi Usaha</span>

            <strong>
              {{ profile.location }}
            </strong>

          </div>

        </div>

      </div>


      <!-- MENU PROFIL -->
      <div class="menu-card">

        <h2>Pengaturan</h2>


        <!-- EDIT PROFIL -->
        <div
          class="menu-item"
          @click="openEditProfile"
        >

          <div class="menu-left">

            <div class="menu-icon">
              ✏️
            </div>

            <div>

              <h3>Edit Profil</h3>

              <p>
                Ubah informasi akun dan usaha
              </p>

            </div>

          </div>

          <span class="arrow">
            ›
          </span>

        </div>


        <!-- PENGATURAN -->
        <div
          class="menu-item"
          @click="showMessage('Pengaturan')"
        >

          <div class="menu-left">

            <div class="menu-icon">
              ⚙️
            </div>

            <div>

              <h3>Pengaturan</h3>

              <p>
                Atur preferensi aplikasi
              </p>

            </div>

          </div>

          <span class="arrow">
            ›
          </span>

        </div>


        <!-- BANTUAN -->
        <div
          class="menu-item"
          @click="showMessage('Bantuan')"
        >

          <div class="menu-left">

            <div class="menu-icon">
              ❓
            </div>

            <div>

              <h3>Bantuan</h3>

              <p>
                Bantuan penggunaan aplikasi
              </p>

            </div>

          </div>

          <span class="arrow">
            ›
          </span>

        </div>

      </div>


      <!-- TENTANG APLIKASI -->
      <div class="about-card">

        <div class="about-icon">
          🛍️
        </div>

        <div>

          <h2>UMKMGo</h2>

          <p>
            Aplikasi sederhana untuk membantu
            UMKM mengelola produk, stok, dan
            transaksi penjualan.
          </p>

          <span>
            Versi 1.0.0
          </span>

        </div>

      </div>


      <!-- LOGOUT -->
      <ion-button
        expand="block"
        fill="outline"
        class="logout-button"
        @click="logout"
      >
        🚪 Keluar
      </ion-button>


      <!-- MODAL EDIT PROFIL -->
      <ion-modal
        :is-open="showEditModal"
        @didDismiss="closeEditProfile"
      >

        <ion-header>

          <ion-toolbar>

            <ion-buttons slot="start">

              <ion-button @click="closeEditProfile">
                Batal
              </ion-button>

            </ion-buttons>

            <ion-title>
              Edit Profil
            </ion-title>

          </ion-toolbar>

        </ion-header>


        <ion-content class="edit-content">

          <div class="edit-form">

            <div class="form-group">

              <label>
                Nama
              </label>

              <ion-input
                v-model="editForm.name"
                type="text"
                fill="outline"
                placeholder="Masukkan nama"
              ></ion-input>

            </div>


            <div class="form-group">

              <label>
                Email
              </label>

              <ion-input
                v-model="editForm.email"
                type="email"
                fill="outline"
                placeholder="Masukkan email"
              ></ion-input>

            </div>


            <div class="form-group">

              <label>
                Nama Usaha
              </label>

              <ion-input
                v-model="editForm.business"
                type="text"
                fill="outline"
                placeholder="Masukkan nama usaha"
              ></ion-input>

            </div>


            <div class="form-group">

              <label>
                Lokasi Usaha
              </label>

              <ion-input
                v-model="editForm.location"
                type="text"
                fill="outline"
                placeholder="Masukkan lokasi usaha"
              ></ion-input>

            </div>


            <ion-button
              expand="block"
              class="save-button"
              @click="saveProfile"
            >
              💾 Simpan Perubahan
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
  IonButtons,
  IonModal,
  IonInput,
  toastController
} from '@ionic/vue'

import { reactive, ref } from 'vue'

import { useRouter } from 'vue-router'


const router = useRouter()


/* ==========================================
   DATA PROFIL
========================================== */

const profile = reactive({

  name: 'Dina Safitri',

  email: 'dina@email.com',

  business: 'UMKMGo Store',

  location: 'Kota Kendari'

})


/* ==========================================
   MODAL EDIT PROFIL
========================================== */

const showEditModal = ref(false)


/* ==========================================
   DATA FORM EDIT
========================================== */

const editForm = reactive({

  name: '',

  email: '',

  business: '',

  location: ''

})


/* ==========================================
   KEMBALI KE DASHBOARD
========================================== */

function backToDashboard() {

  router.replace('/dashboard')

}


/* ==========================================
   BUKA EDIT PROFIL
========================================== */

function openEditProfile() {

  editForm.name = profile.name

  editForm.email = profile.email

  editForm.business = profile.business

  editForm.location = profile.location

  showEditModal.value = true

}


/* ==========================================
   TUTUP EDIT PROFIL
========================================== */

function closeEditProfile() {

  showEditModal.value = false

}


/* ==========================================
   SIMPAN PROFIL
========================================== */

async function saveProfile() {

  if (
    !editForm.name.trim() ||
    !editForm.email.trim() ||
    !editForm.business.trim() ||
    !editForm.location.trim()
  ) {

    const toast =
      await toastController.create({

        message: 'Semua data profil harus diisi.',

        duration: 2000,

        position: 'top',

        color: 'warning'

      })

    await toast.present()

    return

  }


  profile.name = editForm.name

  profile.email = editForm.email

  profile.business = editForm.business

  profile.location = editForm.location


  showEditModal.value = false


  const toast =
    await toastController.create({

      message: 'Profil berhasil diperbarui.',

      duration: 2000,

      position: 'top',

      color: 'success'

    })

  await toast.present()

}


/* ==========================================
   PESAN SEMENTARA
========================================== */

const showMessage = async (
  message: string
) => {

  const toast =
    await toastController.create({

      message:
        `${message} akan dikembangkan pada tahap berikutnya.`,

      duration: 2000,

      position: 'top',

      color: 'primary'

    })

  await toast.present()

}


/* ==========================================
   LOGOUT
========================================== */

const logout = async () => {

  const toast =
    await toastController.create({

      message:
        'Anda telah keluar dari akun.',

      duration: 1000,

      position: 'top',

      color: 'success'

    })

  await toast.present()


  setTimeout(() => {

    router.push('/home')

  }, 1000)

}

</script>


<style scoped>

/* ==========================================
   HALAMAN
========================================== */

.profile-page {

  --background: #f5f7fa;

  padding: 20px;

}


/* ==========================================
   HEADER
========================================== */

.main-header ion-toolbar {

  --background: #16875b;

  --color: white;

  min-height: 65px;

}


.main-header ion-title {

  color: white;

  font-weight: 800;

}


.main-header ion-button {

  --color: white;

  font-size: 24px;

}


/* ==========================================
   PROFIL HEADER
========================================== */

.profile-header {

  text-align: center;

  padding: 25px 0 30px;

}


.avatar {

  width: 90px;

  height: 90px;

  margin: 0 auto 15px;

  border-radius: 50%;

  background: #e8f0ff;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 45px;

  border: 4px solid white;

  box-shadow:
    0 4px 15px rgba(0, 0, 0, 0.08);

}


.profile-header h1 {

  margin: 0;

  font-size: 24px;

  font-weight: 700;

  color: #222;

}


.profile-header p {

  margin: 6px 0 0;

  color: #777;

  font-size: 14px;

}


/* ==========================================
   PROFILE CARD
========================================== */

.profile-card {

  background: white;

  border-radius: 18px;

  padding: 20px;

  margin-bottom: 20px;

  box-shadow:
    0 3px 12px rgba(0, 0, 0, 0.05);

}


.profile-card h2,
.menu-card h2 {

  margin: 0 0 15px;

  font-size: 18px;

  color: #222;

}


.profile-item {

  display: flex;

  align-items: center;

  gap: 12px;

  padding: 13px 0;

  border-bottom: 1px solid #eee;

}


.profile-item:last-child {

  border-bottom: none;

}


.item-icon {

  width: 40px;

  height: 40px;

  border-radius: 11px;

  background: #eef4ff;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 19px;

}


.item-content {

  flex: 1;

}


.item-content span {

  display: block;

  color: #888;

  font-size: 12px;

  margin-bottom: 4px;

}


.item-content strong {

  display: block;

  color: #333;

  font-size: 14px;

}


/* ==========================================
   MENU
========================================== */

.menu-card {

  background: white;

  border-radius: 18px;

  padding: 20px;

  margin-bottom: 20px;

  box-shadow:
    0 3px 12px rgba(0, 0, 0, 0.05);

}


.menu-item {

  display: flex;

  align-items: center;

  justify-content: space-between;

  padding: 14px 0;

  border-bottom: 1px solid #eee;

  cursor: pointer;

}


.menu-item:last-child {

  border-bottom: none;

}


.menu-left {

  display: flex;

  align-items: center;

  gap: 12px;

}


.menu-icon {

  width: 42px;

  height: 42px;

  border-radius: 12px;

  background: #eef4ff;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 20px;

}


.menu-item h3 {

  margin: 0;

  font-size: 15px;

  color: #222;

}


.menu-item p {

  margin: 4px 0 0;

  font-size: 11px;

  color: #888;

}


.arrow {

  font-size: 25px;

  color: #999;

}


/* ==========================================
   ABOUT
========================================== */

.about-card {

  background: #eef4ff;

  border-radius: 18px;

  padding: 18px;

  display: flex;

  gap: 13px;

  margin-bottom: 20px;

}


.about-icon {

  width: 45px;

  height: 45px;

  border-radius: 12px;

  background: white;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 22px;

  flex-shrink: 0;

}


.about-card h2 {

  margin: 0 0 5px;

  font-size: 17px;

  color: #222;

}


.about-card p {

  margin: 0 0 8px;

  color: #666;

  font-size: 12px;

  line-height: 1.6;

}


.about-card span {

  color: #777;

  font-size: 11px;

}


/* ==========================================
   LOGOUT
========================================== */

.logout-button {

  height: 50px;

  margin-bottom: 30px;

  --border-radius: 12px;

}


/* ==========================================
   EDIT PROFIL
========================================== */

.edit-content {

  --background: #f5f7fa;

}


.edit-form {

  padding: 25px 20px;

}


.form-group {

  margin-bottom: 18px;

}


.form-group label {

  display: block;

  margin-bottom: 8px;

  color: #334;

  font-size: 13px;

  font-weight: 600;

}


.form-group ion-input {

  --background: white;

  --border-radius: 12px;

}


.save-button {

  margin-top: 25px;

  --background: #16875b;

  --border-radius: 12px;

  height: 50px;

}

</style>