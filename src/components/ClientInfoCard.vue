<script setup lang="ts">
import { ref } from 'vue'
import { updateClient } from '@/modules/script/edit/edit_client'

const props = defineProps<{
  client: any
}>()

const emit = defineEmits(['delete', 'refresh'])

const isEditing = ref(false)
const isSaving = ref(false)
const editData = ref<any>({})

const startEdit = () => {
  editData.value = { ...props.client }
  isEditing.value = true
}

const cancelEdit = () => {
  isEditing.value = false
  editData.value = {}
}

const saveEdit = async () => {
  if (!editData.value.name || !editData.value.nit) {
    alert('Razón Social y NIT son obligatorios')
    return
  }
  isSaving.value = true
  try {
    await updateClient(editData.value)
    isEditing.value = false
    emit('refresh')
  } catch (error) {
    console.error('Error actualizando cliente', error)
    alert('Error al actualizar el cliente')
  } finally {
    isSaving.value = false
  }
}
</script>

<template>
  <div class="data-card">
    <div class="table-header">
      <h3 class="headline-sm">Información Razón Social</h3>
      <div class="actions-cell" v-if="client && !isEditing">
        <button class="btn-icon" @click="startEdit" title="Editar">
          <i class="bi bi-pencil"></i>
        </button>
        <button class="btn-icon text-error" @click="$emit('delete', client.id)" title="Eliminar">
          <i class="bi bi-trash"></i>
        </button>
      </div>
      <div class="actions-cell" v-if="isEditing">
        <button class="btn-ghost" @click="cancelEdit" :disabled="isSaving" style="padding: 4px 8px; font-size: 12px;">Cancelar</button>
        <button class="btn-primary" @click="saveEdit" :disabled="isSaving" style="padding: 4px 8px; font-size: 12px;">Guardar</button>
      </div>
    </div>
    
    <div class="card-body" v-if="client && !isEditing">
      <div class="detail-row">
        <span class="label-caps">Razón Social</span>
        <span class="body-md strong">{{ client.name }}</span>
      </div>
      <div class="detail-row">
        <span class="label-caps">NIT</span>
        <span class="body-md">{{ client.nit }}</span>
      </div>
      <div class="detail-row">
        <span class="label-caps">Teléfono</span>
        <span class="body-md">{{ client.phone }}</span>
      </div>
      <div class="detail-row">
        <span class="label-caps">ARL</span>
        <span class="body-md">{{ client.arl }}</span>
      </div>
      <div class="detail-row">
        <span class="label-caps">Email</span>
        <span class="body-md">{{ client.email || '--' }}</span>
      </div>
    </div>

    <div class="card-body" v-else-if="isEditing">
      <div class="detail-row" style="padding: 6px 0;">
        <span class="label-caps" style="align-self: center; width: 100px;">Razón Social</span>
        <input v-model="editData.name" class="form-control" type="text" style="flex: 1;" />
      </div>
      <div class="detail-row" style="padding: 6px 0;">
        <span class="label-caps" style="align-self: center; width: 100px;">NIT</span>
        <input v-model="editData.nit" class="form-control" type="text" style="flex: 1;" />
      </div>
      <div class="detail-row" style="padding: 6px 0;">
        <span class="label-caps" style="align-self: center; width: 100px;">Teléfono</span>
        <input v-model="editData.phone" class="form-control" type="text" style="flex: 1;" />
      </div>
      <div class="detail-row" style="padding: 6px 0;">
        <span class="label-caps" style="align-self: center; width: 100px;">ARL</span>
        <input v-model="editData.arl" class="form-control" type="text" style="flex: 1;" />
      </div>
      <div class="detail-row" style="padding: 6px 0;">
        <span class="label-caps" style="align-self: center; width: 100px;">Email</span>
        <input v-model="editData.email" class="form-control" type="email" style="flex: 1;" />
      </div>
    </div>

    <div class="card-body empty-state body-md text-dim" v-else>
      Busca o vincula un cliente para ver su información.
    </div>
  </div>
</template>

<style scoped>
.form-control {
  padding: 6px 12px;
  border: 1px solid #e1e2e4;
  border-radius: 4px;
  font-family: inherit;
  font-size: 14px;
}
.form-control:focus {
  border-color: #0052cc;
  outline: none;
  box-shadow: 0 0 0 3px rgba(0, 82, 204, 0.1);
}
</style>
