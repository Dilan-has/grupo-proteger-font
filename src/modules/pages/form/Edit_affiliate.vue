<template>
  <div class="container">
    <h2>Editar Afiliado</h2>

    <form @submit.prevent="updateAffiliate">
      <div class="mb-3">
        <label for="name" class="form-label">Nombre</label>
        <input type="text" v-model="affiliate.name" class="form-control" id="name" />
      </div>

      <div class="mb-3">
        <label for="cc" class="form-label">Cédula</label>
        <input type="text" v-model="affiliate.cc" class="form-control" id="cc" />
      </div>

      <div class="mb-3">
        <label for="eps" class="form-label">EPS</label>
        <input type="text" v-model="affiliate.eps" class="form-control" id="eps" />
      </div>

      <div class="mb-3">
        <label for="status" class="form-label">Estado</label>
        <select v-model="affiliate.status" class="form-select" id="status">
          <option value="ACTIVE">Activo</option>
          <option value="RETIRED">Retirado</option>
        </select>
      </div>

      <div class="mb-3">
        <label for="id_client" class="form-label">ID Cliente</label>
        <input type="number" v-model="affiliate.id_client" class="form-control" id="id_client" />
      </div>

      <div class="mb-3">
        <label for="pension" class="form-label">Pensión</label>
        <input type="text" v-model="affiliate.pension" class="form-control" id="pension" />
      </div>

      <div class="mb-3">
        <label for="risk" class="form-label">Riesgo</label>
        <input type="text" v-model="affiliate.risk" class="form-control" id="risk" />
      </div>

      <div class="mb-3">
        <label for="caja" class="form-label">Caja</label>
        <input type="text" v-model="affiliate.caja" class="form-control" id="caja" />
      </div>

      <div class="mb-3">
        <label for="income" class="form-label">Fecha de Ingreso</label>
        <input type="date" v-model="affiliate.income" class="form-control" id="income" />
      </div>

      <div class="mb-3">
        <label for="birthdate" class="form-label">Fecha de Nacimiento</label>
        <input type="date" v-model="affiliate.birthdate" class="form-control" id="birthdate" />
      </div>

      <div class="mb-3">
        <label for="last_payment_date" class="form-label">Último Pago</label>
        <input type="date" v-model="affiliate.last_payment_date" class="form-control" id="last_payment_date" />
      </div>

      <button type="submit" class="btn btn-primary">Guardar Cambios</button>
    </form>

    <!-- Toast -->
    <div class="position-fixed bottom-0 end-0 p-3" style="z-index: 9999">
      <div ref="toast" class="toast align-items-center text-white" :class="toastClass" role="alert"
        aria-live="assertive" aria-atomic="true">
        <div class="d-flex">
          <div class="toast-body">
            {{ toastMessage }}
          </div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"
            aria-label="Close"></button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { updateAffiliate } from '@/modules/script/edit/edit_affiliate'
import { search_affiliate_id } from '@/modules/script/search/search_affiliate'
import { Toast } from 'bootstrap'

export default {
  data() {
    return {
      affiliate: {
        id: '',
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
      },
      toastMessage: '',
      toastClass: ''
    }
  },
  async created() {
    try {
      const id = this.$route.params.id
      if (id) {
        const affiliate = await search_affiliate_id(id)
        if (affiliate) {
          this.affiliate = affiliate
        } else {
          this.showToast('Afiliado no encontrado', 'bg-danger')
        }
      } else {
        this.showToast('ID inválido', 'bg-danger')
      }
    } catch (error) {
      this.showToast('Error al buscar el afiliado', 'bg-danger')
    }
  },
  methods: {
    async updateAffiliate() {
      try {
        await updateAffiliate(this.affiliate)
        this.showToast('Afiliado actualizado correctamente', 'bg-success')
      } catch (error) {
        console.error('Error actualizando el afiliado:', error)
        this.showToast('Error al actualizar el afiliado', 'bg-danger')
      }
    },
    showToast(message, styleClass) {
      this.toastMessage = message
      this.toastClass = styleClass

      this.$nextTick(() => {
        const toastEl = this.$refs.toast
        const toast = new Toast(toastEl)
        toast.show()
      })
    }
  }
}
</script>
