<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="login-page">

        <!-- DEKORASI -->
        <div class="decor decor-top"></div>
        <div class="decor decor-bottom"></div>

        <!-- BAGIAN KIRI -->
        <section class="welcome-section">

          <!-- LOGO -->
          <div class="brand">
            <div class="brand-icon">
              <ion-icon :icon="bagHandleOutline"></ion-icon>
            </div>

            <div>
              <div class="brand-name">
                UMKM<span>Go</span>
              </div>

              <div class="brand-subtitle">
                Kelola UMKM, Raih Maju
              </div>
            </div>
          </div>

          <!-- WELCOME -->
          <div class="welcome-content">
            <p class="small-title">
              Selamat Datang
              <span>👋</span>
            </p>

            <h1>
              Kelola Usahamu<br />
              Jadi Lebih Mudah.
            </h1>

            <p class="description">
              Catat produk, stok, transaksi, dan pantau
              perkembangan usaha dalam satu aplikasi.
            </p>
          </div>

          <!-- ILUSTRASI -->
          <div class="shop-illustration">

            <div class="cloud cloud-1"></div>
            <div class="cloud cloud-2"></div>

            <div class="store">
              <div class="store-sign">
                UMKMGo
              </div>

              <div class="roof">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div class="store-body">
                <div class="window">
                  <div></div>
                  <div></div>
                </div>

                <div class="door">
                  <div class="door-handle"></div>
                </div>
              </div>

              <div class="store-ground"></div>
            </div>

            <div class="plant plant-left">🌿</div>
            <div class="plant plant-right">🌿</div>
            <div class="box box-one">📦</div>
            <div class="box box-two">📦</div>
          </div>

          <!-- FITUR -->
          <div class="feature-list">

            <div class="feature-item">
              <div class="feature-icon green">
                <ion-icon :icon="cubeOutline"></ion-icon>
              </div>

              <strong>Kelola Produk</strong>
              <span>Stok lebih teratur</span>
            </div>

            <div class="feature-item">
              <div class="feature-icon orange">
                <ion-icon :icon="cartOutline"></ion-icon>
              </div>

              <strong>Catat Transaksi</strong>
              <span>Proses lebih cepat</span>
            </div>

            <div class="feature-item">
              <div class="feature-icon blue">
                <ion-icon :icon="barChartOutline"></ion-icon>
              </div>

              <strong>Lihat Statistik</strong>
              <span>Keputusan lebih baik</span>
            </div>

            <div class="feature-item">
              <div class="feature-icon pink">
                <ion-icon :icon="personOutline"></ion-icon>
              </div>

              <strong>Kelola Profil</strong>
              <span>Akun lebih aman</span>
            </div>

          </div>
        </section>

        <!-- BAGIAN KANAN -->
        <section class="login-section">

          <div class="login-card">

            <!-- HEADER CARD -->
            <div class="card-brand">

              <div class="card-brand-icon">
                <ion-icon :icon="bagHandleOutline"></ion-icon>
              </div>

              <div>
                <div class="card-brand-name">
                  UMKM<span>Go</span>
                </div>

                <p>
                  Kelola Usaha, Lebih Mudah
                </p>
              </div>

            </div>

            <div class="card-heading">
              <h2>Masuk ke Akun</h2>

              <p>
                Silakan masuk untuk mengelola usaha Anda
              </p>
            </div>

            <!-- EMAIL -->
            <div class="input-group">

              <label>Email</label>

              <div
                class="input-wrapper"
                :class="{ error: emailError }"
              >
                <ion-icon :icon="mailOutline"></ion-icon>

                <ion-input
                  v-model="email"
                  type="email"
                  placeholder="Masukkan email"
                  @ionInput="clearEmailError"
                ></ion-input>
              </div>

              <small v-if="emailError">
                {{ emailError }}
              </small>

            </div>

            <!-- PASSWORD -->
            <div class="input-group">

              <div class="label-row">
                <label>Password</label>

                <button
                  type="button"
                  class="forgot-button"
                  @click="forgotPassword"
                >
                  Lupa password?
                </button>
              </div>

              <div
                class="input-wrapper"
                :class="{ error: passwordError }"
              >
                <ion-icon :icon="lockClosedOutline"></ion-icon>

                <ion-input
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="Masukkan password"
                  @ionInput="clearPasswordError"
                ></ion-input>

                <button
                  type="button"
                  class="password-toggle"
                  @click="showPassword = !showPassword"
                >
                  <ion-icon
                    :icon="
                      showPassword
                        ? eyeOffOutline
                        : eyeOutline
                    "
                  ></ion-icon>
                </button>

              </div>

              <small v-if="passwordError">
                {{ passwordError }}
              </small>

            </div>

            <!-- INGAT SAYA -->
            <div class="remember-row">

              <label class="remember">

                <input
                  v-model="rememberMe"
                  type="checkbox"
                />

                <span class="checkmark"></span>

                <span>Ingat saya</span>

              </label>

            </div>

            <!-- BUTTON MASUK -->
            <button
              class="login-button"
              @click="login"
            >
              <span>MASUK</span>

              <ion-icon
                :icon="arrowForwardOutline"
              ></ion-icon>
            </button>

            <!-- DIVIDER -->
            <div class="divider">
              <span></span>
              <p>atau</p>
              <span></span>
            </div>

            <!-- REGISTER -->
            <div class="register-text">
              Belum punya akun?

              <button
                type="button"
                @click="register"
              >
                Daftar
              </button>
            </div>

            <!-- FOOTER -->
            <div class="card-footer">
              <span>UMKMGo</span>
              <span>•</span>
              <span>Kelola usaha lebih mudah</span>
            </div>

          </div>

        </section>

      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonContent,
  IonIcon,
  IonInput,
  toastController
} from '@ionic/vue'

import {
  bagHandleOutline,
  cubeOutline,
  cartOutline,
  barChartOutline,
  personOutline,
  mailOutline,
  lockClosedOutline,
  eyeOutline,
  eyeOffOutline,
  arrowForwardOutline
} from 'ionicons/icons'

import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const showPassword = ref(false)

const emailError = ref('')
const passwordError = ref('')

const clearEmailError = () => {
  emailError.value = ''
}

const clearPasswordError = () => {
  passwordError.value = ''
}

const showToast = async (
  message: string,
  color: 'success' | 'danger' | 'warning'
) => {
  const toast = await toastController.create({
    message,
    duration: 2200,
    position: 'top',
    color
  })

  await toast.present()
}

const login = async () => {
  emailError.value = ''
  passwordError.value = ''

  if (!email.value.trim()) {
    emailError.value = 'Email wajib diisi.'
    return
  }

  if (!email.value.includes('@')) {
    emailError.value = 'Format email tidak valid.'
    return
  }

  if (!password.value.trim()) {
    passwordError.value = 'Password wajib diisi.'
    return
  }

  if (password.value.length < 6) {
    passwordError.value =
      'Password minimal 6 karakter.'
    return
  }

  await showToast(
    'Login berhasil. Selamat datang di UMKMGo! 👋',
    'success'
  )

  router.push('/dashboard')
}

const forgotPassword = async () => {
  await showToast(
    'Fitur lupa password akan segera tersedia.',
    'warning'
  )
}

const register = async () => {
  await showToast(
    'Halaman pendaftaran akan segera tersedia.',
    'warning'
  )
}
</script>

<style scoped>
/* =========================================
   DASAR
========================================= */

* {
  box-sizing: border-box;
}

.login-page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  background:
    radial-gradient(
      circle at 10% 10%,
      rgba(214, 245, 235, 0.9),
      transparent 28%
    ),
    radial-gradient(
      circle at 90% 90%,
      rgba(255, 239, 198, 0.65),
      transparent 25%
    ),
    #f6fbf9;

  color: #183d52;
  position: relative;
  overflow: hidden;
}

/* =========================================
   DEKORASI
========================================= */

.decor {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}

.decor-top {
  width: 220px;
  height: 220px;
  right: -90px;
  top: -100px;
  background: #e8f5d9;
}

.decor-bottom {
  width: 280px;
  height: 280px;
  left: -150px;
  bottom: -170px;
  background: #dff4eb;
}

/* =========================================
   BAGIAN KIRI
========================================= */

.welcome-section {
  padding: 42px 6vw 35px;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* =========================================
   BRAND
========================================= */

.brand {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-bottom: 48px;
}

.brand-icon {
  width: 48px;
  height: 48px;
  border-radius: 15px;
  background: linear-gradient(
    135deg,
    #0c9a72,
    #58cfa5
  );
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  box-shadow:
    0 10px 22px rgba(12, 154, 114, 0.2);
}

.brand-name {
  font-size: 28px;
  font-weight: 900;
  color: #153f55;
  letter-spacing: -1px;
}

.brand-name span {
  color: #0a9b73;
}

.brand-subtitle {
  font-size: 11px;
  color: #78918e;
  margin-top: 1px;
}

/* =========================================
   WELCOME TEXT
========================================= */

.welcome-content {
  max-width: 590px;
}

.small-title {
  color: #0b8f6c;
  font-size: 19px;
  margin: 0 0 10px;
  font-weight: 600;
}

.small-title span {
  font-size: 25px;
}

.welcome-content h1 {
  font-size: clamp(38px, 4vw, 58px);
  line-height: 1.08;
  letter-spacing: -2px;
  margin: 0 0 18px;
  color: #143e54;
  font-weight: 800;
}

.description {
  color: #66818b;
  font-size: 16px;
  line-height: 1.7;
  margin: 0;
  max-width: 490px;
}

/* =========================================
   ILUSTRASI TOKO
========================================= */

.shop-illustration {
  height: 265px;
  max-width: 580px;
  margin: 18px 0 8px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: flex-end;
}

.cloud {
  position: absolute;
  background: rgba(255, 255, 255, 0.72);
  border-radius: 50px;
}

.cloud-1 {
  width: 100px;
  height: 36px;
  top: 40px;
  left: 80px;
}

.cloud-2 {
  width: 125px;
  height: 40px;
  top: 20px;
  right: 65px;
}

/* toko */

.store {
  width: 300px;
  height: 210px;
  position: relative;
  z-index: 2;
  margin-bottom: 20px;
}

.store-sign {
  width: 135px;
  height: 38px;
  position: absolute;
  top: 0;
  left: 82px;
  z-index: 5;
  border-radius: 8px;
  background: #159c76;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 15px;
  border: 4px solid #f5c768;
  transform: rotate(-2deg);
}

.roof {
  position: absolute;
  left: 18px;
  top: 40px;
  width: 265px;
  height: 55px;
  background: #ef9142;
  border-radius: 8px 8px 20px 20px;
  overflow: hidden;
  display: flex;
}

.roof span {
  flex: 1;
  height: 100%;
}

.roof span:nth-child(even) {
  background: #fff9e8;
}

.store-body {
  position: absolute;
  left: 30px;
  top: 86px;
  width: 240px;
  height: 105px;
  background: #fffdf4;
  border: 4px solid #f0c97b;
  border-top: none;
  border-radius: 0 0 8px 8px;
}

.window {
  position: absolute;
  left: 20px;
  top: 23px;
  width: 82px;
  height: 63px;
  background: #a9dce5;
  border: 5px solid #3f8790;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.window div {
  border-right: 3px solid #3f8790;
}

.window div:last-child {
  border-right: none;
}

.door {
  position: absolute;
  right: 25px;
  bottom: 0;
  width: 65px;
  height: 84px;
  background: #bce4d8;
  border: 5px solid #428b7b;
  border-bottom: none;
}

.door-handle {
  position: absolute;
  right: 8px;
  top: 43px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #f0a73c;
}

.store-ground {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 14px;
  border-radius: 50%;
  background: #bdded0;
}

.plant {
  position: absolute;
  z-index: 3;
  font-size: 58px;
  bottom: 17px;
}

.plant-left {
  left: 40px;
}

.plant-right {
  right: 40px;
}

.box {
  position: absolute;
  z-index: 4;
  font-size: 38px;
  bottom: 20px;
}

.box-one {
  left: 115px;
}

.box-two {
  right: 112px;
  font-size: 31px;
}

/* =========================================
   FITUR
========================================= */

.feature-list {
  max-width: 600px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid #d9e9e4;
  padding-top: 20px;
}

.feature-item {
  padding: 0 15px;
  border-right: 1px solid #d9e9e4;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.feature-item:first-child {
  padding-left: 0;
}

.feature-item:last-child {
  border-right: none;
}

.feature-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 18px;
  margin-bottom: 5px;
}

.feature-icon.green {
  background: #39b991;
}

.feature-icon.orange {
  background: #f2ad3f;
}

.feature-icon.blue {
  background: #4ca8dd;
}

.feature-icon.pink {
  background: #ee7d84;
}

.feature-item strong {
  font-size: 11px;
  color: #244d60;
}

.feature-item span {
  font-size: 9px;
  color: #81969d;
}

/* =========================================
   LOGIN SECTION
========================================= */

.login-section {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 45px 6vw 45px 30px;
  position: relative;
  z-index: 2;
}

/* =========================================
   LOGIN CARD
========================================= */

.login-card {
  width: 100%;
  max-width: 500px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid #dcece7;
  border-radius: 28px;
  padding: 38px 42px;
  box-shadow:
    0 25px 60px rgba(34, 83, 70, 0.09);
}

/* =========================================
   CARD BRAND
========================================= */

.card-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 32px;
}

.card-brand-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: linear-gradient(
    135deg,
    #0b9a72,
    #5bcea7
  );
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 25px;
}

.card-brand-name {
  font-size: 25px;
  font-weight: 900;
  color: #153f55;
}

.card-brand-name span {
  color: #0b9a72;
}

.card-brand p {
  margin: 1px 0 0;
  color: #78918f;
  font-size: 10px;
}

/* =========================================
   HEADING
========================================= */

.card-heading {
  margin-bottom: 25px;
}

.card-heading h2 {
  margin: 0 0 7px;
  color: #173f54;
  font-size: 27px;
}

.card-heading p {
  margin: 0;
  color: #83969e;
  font-size: 13px;
}

/* =========================================
   INPUT
========================================= */

.input-group {
  margin-bottom: 18px;
}

.input-group label {
  display: block;
  color: #3e5d6a;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 8px;
}

.label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.forgot-button {
  border: none;
  background: transparent;
  color: #0b9b74;
  font-size: 11px;
  cursor: pointer;
}

.input-wrapper {
  height: 54px;
  background: #f5faf9;
  border: 1px solid #d9ebe5;
  border-radius: 14px;
  display: flex;
  align-items: center;
  padding: 0 15px;
  gap: 11px;
  transition: 0.2s;
}

.input-wrapper:focus-within {
  border-color: #27aa84;
  background: white;
  box-shadow:
    0 0 0 4px rgba(39, 170, 132, 0.08);
}

.input-wrapper.error {
  border-color: #e76d72;
}

.input-wrapper > ion-icon {
  color: #5890a0;
  font-size: 20px;
}

.input-wrapper ion-input {
  --padding-start: 0;
  --padding-end: 0;
  --padding-top: 0;
  --padding-bottom: 0;
  --color: #234c5e;
  --placeholder-color: #9aabb0;
  font-size: 13px;
}

.input-group small {
  display: block;
  color: #dc6067;
  font-size: 10px;
  margin-top: 6px;
}

.password-toggle {
  border: none;
  background: transparent;
  color: #7d999f;
  font-size: 19px;
  cursor: pointer;
  display: flex;
}

/* =========================================
   REMEMBER
========================================= */

.remember-row {
  margin: 3px 0 20px;
}

.remember {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 11px;
  color: #617b83;
  cursor: pointer;
  width: fit-content;
}

.remember input {
  display: none;
}

.checkmark {
  width: 18px;
  height: 18px;
  border: 1px solid #c9dfd9;
  border-radius: 5px;
  background: white;
  position: relative;
}

.remember input:checked + .checkmark {
  background: #13a078;
  border-color: #13a078;
}

.remember input:checked + .checkmark::after {
  content: "✓";
  color: white;
  font-size: 12px;
  position: absolute;
  left: 3px;
  top: 0px;
}

/* =========================================
   BUTTON
========================================= */

.login-button {
  width: 100%;
  height: 54px;
  border: none;
  border-radius: 15px;
  background: linear-gradient(
    135deg,
    #0a9971,
    #24b58b
  );
  color: white;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  cursor: pointer;
  box-shadow:
    0 10px 22px rgba(13, 157, 116, 0.22);
  transition: 0.25s;
}

.login-button:hover {
  transform: translateY(-2px);
  box-shadow:
    0 14px 25px rgba(13, 157, 116, 0.27);
}

.login-button:active {
  transform: translateY(0);
}

.login-button ion-icon {
  font-size: 20px;
}

/* =========================================
   DIVIDER
========================================= */

.divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 24px 0;
}

.divider span {
  flex: 1;
  height: 1px;
  background: #e1ece9;
}

.divider p {
  margin: 0;
  color: #9aacb0;
  font-size: 10px;
}

/* =========================================
   REGISTER
========================================= */

.register-text {
  text-align: center;
  color: #7b9197;
  font-size: 12px;
}

.register-text button {
  border: none;
  background: transparent;
  color: #0a9b73;
  font-weight: 800;
  cursor: pointer;
  font-size: 12px;
}

/* =========================================
   FOOTER
========================================= */

.card-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  margin-top: 30px;
  color: #a0afb2;
  font-size: 9px;
}

.card-footer span:first-child {
  color: #0b9b73;
  font-weight: 700;
}

/* =========================================
   RESPONSIVE
========================================= */

@media (max-width: 1100px) {
  .login-page {
    grid-template-columns: 1fr 0.9fr;
  }

  .welcome-section {
    padding-left: 35px;
    padding-right: 25px;
  }

  .login-section {
    padding-left: 20px;
    padding-right: 35px;
  }

  .welcome-content h1 {
    font-size: 43px;
  }

  .shop-illustration {
    transform: scale(0.88);
    transform-origin: left bottom;
    width: 580px;
  }
}

@media (max-width: 800px) {
  .login-page {
    display: block;
    overflow-y: auto;
  }

  .welcome-section {
    padding: 30px 22px 10px;
  }

  .brand {
    margin-bottom: 35px;
  }

  .welcome-content h1 {
    font-size: 38px;
  }

  .shop-illustration {
    margin: 5px auto;
    transform: scale(0.8);
    transform-origin: center;
    width: 500px;
  }

  .feature-list {
    max-width: 100%;
    margin-bottom: 25px;
  }

  .login-section {
    padding: 10px 22px 35px;
  }

  .login-card {
    max-width: 600px;
    margin: auto;
  }
}

@media (max-width: 520px) {
  .welcome-section {
    padding: 25px 17px 5px;
  }

  .brand {
    margin-bottom: 28px;
  }

  .brand-name {
    font-size: 23px;
  }

  .welcome-content h1 {
    font-size: 32px;
    letter-spacing: -1px;
  }

  .description {
    font-size: 13px;
  }

  .shop-illustration {
    height: 220px;
    width: 420px;
    transform: scale(0.7);
    margin-left: -30px;
  }

  .feature-list {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px 0;
  }

  .feature-item {
    border-right: none;
  }

  .feature-item:nth-child(odd) {
    border-right: 1px solid #d9e9e4;
  }

  .login-section {
    padding: 10px 15px 30px;
  }

  .login-card {
    border-radius: 22px;
    padding: 28px 20px;
  }

  .card-heading h2 {
    font-size: 23px;
  }
}
</style>
