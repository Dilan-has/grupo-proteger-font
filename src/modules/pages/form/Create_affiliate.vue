<template>
  <div class="container">
    <div class="toast-container position-fixed top-0 end-0 p-3">
      <div ref="successToast" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="toast-header">
          <strong class="me-auto">Éxito</strong>
          <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
        <div class="toast-body">
          Afiliado creado correctamente.
        </div>
      </div>

      <div ref="errorToast" class="toast text-white bg-danger" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="toast-header">
          <strong class="me-auto">Error</strong>
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
        <div class="toast-body">
          Ha ocurrido un error al crear el afiliado.
        </div>
      </div>
    </div>

    <h2>Crear Afiliado</h2>
    <form @submit.prevent="createNewAffiliate">
      <div class="mb-3">
        <label for="cc" class="form-label">CC</label>
        <input type="text" v-model="affiliate.cc" class="form-control" id="cc" />
      </div>
      <div class="mb-3">
        <label for="cc" class="form-label">Name</label>
        <input type="text" v-model="affiliate.name" class="form-control" id="cc" />
      </div>
      <div class="mb-3">
        <label for="eps" class="form-label">Eps</label>
        <input type="text" v-model="affiliate.eps" class="form-control" id="eps" />
      </div>
      <div class="mb-3">
        <label for="status" class="form-label">Estado</label>
        <select v-model="affiliate.status" class="form-select" id="status">
          <option disabled value="">Seleccione un estado</option>
          <option value="ACTIVE">ACTIVE</option>
          <option value="RETIRED">RETIRED</option>
        </select>
      </div>

      <div class="mb-3">
        <label for="searchInput" class="form-label">Buscar Cliente</label>
        <div class="dropdown">
          <input class="form-control" v-model="searchQuery" @input="filterSuggestions"
            placeholder="Escribe para buscar cliente..." id="searchInput" />
          <ul v-if="filteredSuggestions.length" class="dropdown-menu show" aria-labelledby="searchInput"
            style="max-height: 200px; overflow-y: auto">
            <li v-for="(suggestion, index) in filteredSuggestions" :key="index" @click="selectSuggestion(suggestion)"
              class="dropdown-item" role="button">
              {{ suggestion.Name }} - {{ suggestion.ID }}
            </li>
          </ul>
        </div>
      </div>

      <div class="mb-3">
        <label for="id_client" class="form-label">Id cliente</label>
        <input type="text" v-model="affiliate.id_client" class="form-control" id="id_client" readonly />
      </div>
      <div class="mb-3">
        <label for="client_name" class="form-label">Nombre Cliente</label>
        <input type="text" v-model="client.name" class="form-control" id="client_name" readonly />
      </div>

      <div class="mb-3">
        <label for="pension" class="form-label">Pensión</label>
        <input type="text" v-model="affiliate.pension" class="form-control" id="pension" />
      </div>
      <div class="mb-3">
        <label for="risk" class="form-label">Riesgo</label>
        <select v-model="affiliate.risk" class="form-select" id="risk">
          <option disabled value="">Seleccione un riesgo</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
        </select>
      </div>
      <div class="mb-3">
        <label for="caja" class="form-label">Caja</label>
        <select v-model="affiliate.caja" class="form-select" id="caja">
          <option disabled value="">Seleccione una caja</option>
          <option value="Caja 1">Caja 1</option>
          <option value="Caja 2">Caja 2</option>
          <option value="Caja 3">Caja 3</option>
        </select>
      </div>
      <div class="mb-3">
        <label for="income" class="form-label">Ingreso</label>
        <input type="date" v-model="affiliate.income" class="form-control" id="income" />
      </div>
      <div class="mb-3">
        <label for="birthdate" class="form-label">Nacimiento</label>
        <input type="date" v-model="affiliate.birthdate" class="form-control" id="birthdate" />
      </div>
      <div class="mb-3">
        <label for="last_payment_date" class="form-label">Ultimo Pago</label>
        <input type="date" v-model="affiliate.last_payment_date" class="form-control" id="last_payment_date" />
      </div>
      <button type="submit" class="btn btn-primary">Guardar Cambios</button>
    </form>
  </div>
</template>

<script>
import { search_affiliate_id } from '@/modules/script/search/search_affiliate.ts'
import { search_all_clients } from '@/modules/script/search/search_client.ts'
import { createAffiliate } from '@/modules/script/create/create_affiliate.ts'
import * as bootstrap from 'bootstrap'

export default {
  data() {
    return {
      affiliate: this.getEmptyAffiliate(),
      searchQuery: '',
      suggestions: [],
      client: {
        name: ''
      },
      filteredSuggestions: []
    }
  },
  async created() {
    try {
      const id = this.$route.params.id
      if (id) {
        const affiliateData = await search_affiliate_id(id)
        if (affiliateData) {
          this.affiliate = affiliateData
        } else {
          console.error('Afiliado no encontrado')
        }
      }
    } catch (error) {
      console.error('Error al buscar el afiliado:', error)
    }
  },
  methods: {
    async createNewAffiliate() {
      try {
        await createAffiliate(this.affiliate)
        const toastElement = this.$refs.successToast
        if (toastElement) {
          const toast = new bootstrap.Toast(toastElement)
          toast.show()
        }
        this.affiliate = this.getEmptyAffiliate();
        this.searchQuery = ''
        this.filteredSuggestions = []
      } catch (error) {
        console.error('Error creando el afiliado:', error)
        const toastElement = this.$refs.errorToast
        if (toastElement) {
          const toast = new bootstrap.Toast(toastElement)
          toast.show()
        }
      }
    },
    getEmptyAffiliate() {
      return {
        name: '',
        cc: '',
        eps: '',
        status: '',
        id_client: '',
        pension: '',
        risk: '',
        caja: '',
        income: '',
        birthdate: '',
        last_payment_date: ''
      }
    },
    filterSuggestions() {
      const query = (this.searchQuery || '').toLowerCase()
      if (!query) {
        this.filteredSuggestions = []
        return
      }
      if (!Array.isArray(this.suggestions)) {
        this.filteredSuggestions = []
        return
      }
      this.filteredSuggestions = this.suggestions.filter((suggestion) =>
        (suggestion.Name || '').toLowerCase().includes(query)
      )
    },
    async searchAllClient() {
      try {
        this.suggestions = await search_all_clients()
      } catch (error) {
        console.error('Error fetching all clients:', error)
      }
    },
    selectSuggestion(suggestion) {
      this.affiliate.id_client = suggestion.ID
      this.client.name = suggestion.Name
      this.searchQuery = suggestion.Name
      this.filteredSuggestions = []
    }
  },
  mounted() {
    this.searchAllClient()
  }
}
</script>