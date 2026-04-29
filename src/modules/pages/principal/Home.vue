<script>
import { login } from '@/modules/script/auth/auth.ts'

export default {
  name: 'AppHome',
  data() {
    return {
      credentials: {
        username: '',
        password: ''
      },
      error: null,
      isLoading: false
    }
  },
  computed: {
    isLoggedIn() {
      return !!localStorage.getItem('token')
    }
  },
  mounted() {
    if (this.isLoggedIn) {
      this.$router.push({ name: 'affiliates' })
    }
  },
  methods: {
    async handleLogin() {
      try {
        this.isLoading = true;
        this.error = null;
        const res = await login(this.credentials)
        console.log("Login exitoso:", res)
        this.$router.push({ name: 'affiliates' })
      } catch (err) {
        console.error("ERROR DETECTADO:", err)
        this.error = err.message || 'Error desconocido al iniciar sesión'
        this.isLoading = false;
      }
    }
  }
}

</script>

<template>
  <div class="container d-flex justify-content-center align-items-center" style="height: 100vh">
    <div class="card" style="width: 400px">
      <div class="card-body">
        <h5 class="card-title text-center">Iniciar Sesión</h5>
        <form @submit.prevent="handleLogin">
          <div class="mb-3">
            <label for="username" class="form-label">Usuario</label>
            <input type="text" class="form-control" id="username" v-model="credentials.username" required />
          </div>
          <div class="mb-3">
            <label for="password" class="form-label">Contraseña</label>
            <input type="password" class="form-control" id="password" v-model="credentials.password" required />
          </div>
          <button type="submit" class="btn btn-primary w-100" :disabled="isLoading">
            <span v-if="isLoading">Iniciando...</span>
            <span v-else>Iniciar Sesión</span>
          </button>
        </form>

        <div v-if="error" class="alert alert-danger mt-3">
          {{ error }}
        </div>
      </div>
    </div>
  </div>
</template>
