<template>
  <div v-if="isOpen" class="modal-backdrop" @click.self="$emit('close')">
    <div class="modal-container form-card">
      <div class="table-header d-flex justify-content-between align-items-center">
        <h3 class="headline-sm m-0">Nuevo Representante Legal</h3>
        <button class="btn-icon" @click="$emit('close')"><i class="bi bi-x-lg"></i></button>
      </div>
      
      <div class="card-body">
        <form @submit.prevent="createNewLegalRep">
          <div class="form-group mb-4">
            <label for="nameInput" class="label-caps mb-2 d-block">Nombre Completo *</label>
            <input 
              type="text" 
              v-model="legalRep.name" 
              class="form-control professional-input" 
              id="nameInput" 
              placeholder="Ej. Juan Pérez" 
              required
            />
          </div>
          
          <div class="form-group mb-4">
            <label for="ccInput" class="label-caps mb-2 d-block">Cédula de Ciudadanía (CC) *</label>
            <input 
              type="text" 
              v-model="legalRep.cc" 
              class="form-control professional-input" 
              id="ccInput" 
              placeholder="Sin puntos ni guiones" 
              required
            />
          </div>
          
          <div class="form-actions mt-4 pt-3">
            <button type="button" class="btn-ghost me-3" @click="$emit('close')" :disabled="isSaving">Cancelar</button>
            <button type="submit" class="btn-primary" :disabled="isSaving">
              <i class="bi bi-save" v-if="!isSaving"></i> 
              {{ isSaving ? 'Guardando...' : 'Guardar' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { createLegalRep } from '@/modules/script/create/create_legal_rep'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'created'])

const legalRep = ref({
  name: '',
  cc: ''
})

const isSaving = ref(false)

const createNewLegalRep = async () => {
  if (!legalRep.value.name || !legalRep.value.cc) return
  
  isSaving.value = true
  try {
    const createdRep = await createLegalRep(legalRep.value)
    
    // Si la API no retorna el objeto con ID, al menos pasamos el nombre
    emit('created', createdRep || { Name: legalRep.value.name, Cc: legalRep.value.cc })
    
    // Limpiar el formulario
    legalRep.value = { name: '', cc: '' }
    emit('close')
    
  } catch (error) {
    console.error('Error creando el representante legal:', error)
    alert('Ocurrió un error al guardar el representante legal.')
  } finally {
    isSaving.value = false
  }
}
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1050;
  animation: fadeIn 0.2s ease;
}

.modal-container {
  width: 100%;
  max-width: 500px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  animation: slideUp 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.form-card {
  border: 1px solid #e1e2e4;
  overflow: hidden;
}

.table-header {
  padding: 16px 24px;
  border-bottom: 1px solid #e1e2e4;
  background: #f8f9fa;
}

.card-body {
  padding: 24px;
}

.label-caps {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #666;
}

.professional-input {
  padding: 10px 14px;
  border: 1px solid #e1e2e4;
  border-radius: 6px;
  font-size: 15px;
  transition: all 0.2s ease;
}

.professional-input:focus {
  border-color: #0052cc;
  box-shadow: 0 0 0 3px rgba(0, 82, 204, 0.1);
  outline: none;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  border-top: 1px solid #eee;
}

.btn-primary {
  background-color: #0052cc;
  color: white;
  border: none;
  padding: 8px 20px;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-primary:hover:not(:disabled) {
  background-color: #0043a6;
}

.btn-primary:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-ghost {
  background: transparent;
  border: 1px solid #ccc;
  color: #555;
  padding: 8px 20px;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-ghost:hover {
  background: #f5f5f5;
  color: #333;
}
</style>
