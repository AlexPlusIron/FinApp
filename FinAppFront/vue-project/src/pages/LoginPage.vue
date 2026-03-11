<script setup>
import './LoginPage.css'
import { useRouter } from 'vue-router'
import * as api from '@/api/api'
import { ref } from 'vue'

const router = useRouter()

const email = ref('')
const password = ref('')

const login = () => {
  const emailPattern = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/

  if (!emailPattern.test(email.value) || email.value.length > 256) {
    alert('Введите корректный email.')
    return
  }

  if (password.value.length < 8) {
    alert('Пароль должен содержать не менее 8 символов.')
    return
  }

  if (password.value.length > 128) {
    alert('Пароль должен быть короче 128 символов.')
    return
  }

  api
    .login(email.value, password.value)
    .then(() => {
      router.push('/')
    })
    .catch(error => {
      console.error(error)
    })
}
</script>

<template>
  <div class="login-form-container">
    <span>Вход</span>

    
    <form class="login-form" @submit.prevent="login">
      <input
        type="email"
        id="email"
        placeholder="Email"
        required
        v-model="email"
      />

      <input
        type="password"
        id="password"
        minlength="8"
        required
        placeholder="Пароль"
        v-model="password"
      />

      <el-button
        type="primary"
        class="submit-btn"
        native-type="submit"
      >
        Войти
      </el-button>

      <a href="/register">Зарегистрироваться</a>
    </form>
  </div>
</template>
