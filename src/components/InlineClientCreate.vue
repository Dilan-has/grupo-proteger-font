<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { createClient } from '@/modules/script/create/create_client'
import { search_legal_rep } from '@/modules/script/search/search_legal_rep'
import { search_all_clients } from '@/modules/script/search/search_client'
import ModalLegalRepCreate from '@/components/ModalLegalRepCreate.vue'

const emit = defineEmits(['created', 'cancel'])

const client = ref({
  name: '',
  nit: '',
  phone: '',
  email: '',
  id_rep: '',
  address: '',
  arl: ''
})

const searchQuery = ref('')
const suggestions = ref<any[]>([])
const clientSuggestions = ref<any[]>([])

const showLegalRepModal = ref(false)

const filteredSuggestions = computed(() => {
  const query = (searchQuery.value || '').toLowerCase()
  if (!query || !Array.isArray(suggestions.value)) return []
  return suggestions.value.filter(s => (s.Name || '').toLowerCase().includes(query))
})

const filteredClientSuggestions = computed(() => {
  const query = (client.value.name || '').toLowerCase()
  if (!query || !Array.isArray(clientSuggestions.value)) return []
  return clientSuggestions.value.filter(s => 
    (s.Name || '').toLowerCase().includes(query) && (s.Name || '').toLowerCase() !== query
  )
})

const selectSuggestion = (suggestion: any) => {
  client.value.id_rep = suggestion.ID
  searchQuery.value = suggestion.Name
}

const selectClientSuggestion = (suggestion: any) => {
  client.value.name = suggestion.Name
  client.value.nit = suggestion.Nit
  client.value.phone = suggestion.Phone || ''
  client.value.email = suggestion.Email || ''
  client.value.address = suggestion.Address || ''
  client.value.arl = suggestion.Arl || ''
  if (suggestion.IdRep) {
    client.value.id_rep = suggestion.IdRep
    const rep = suggestions.value.find(s => s.ID === suggestion.IdRep)
    if (rep) {
      searchQuery.value = rep.Name
    }
  }
}

const handleLegalRepCreated = async (newRep: any) => {
  try {
    suggestions.value = await search_legal_rep()
    const foundRep = suggestions.value.find(s => s.Name === newRep.Name || s.Cc === newRep.Cc)
    if (foundRep) {
      selectSuggestion(foundRep)
    } else {
      searchQuery.value = newRep.Name
    }
  } catch (error) {
    console.error('Error recargando representantes:', error)
  }
}

const isSaving = ref(false)

const saveClient = async () => {
  if (!client.value.nit || !client.value.name) {
    alert('Razón Social y NIT son obligatorios')
    return
  }
  isSaving.value = true
  try {
    await createClient(client.value)
    emit('created', client.value.nit)
    client.value = {
      name: '',
      nit: '',
      phone: '',
      email: '',
      id_rep: '',
      address: '',
      arl: ''
    }
    searchQuery.value = ''
  } catch (e) {
    console.error('Error al guardar cliente', e)
    alert('Ocurrió un error al guardar el cliente.')
  } finally {
    isSaving.value = false
  }
}

onMounted(async () => {
  try {
    suggestions.value = await search_legal_rep()
    clientSuggestions.value = await search_all_clients()
  } catch (error) {
    console.error('Error cargando representantes o clientes:', error)
  }
})
</script>

<template>
  <div class="data-card inline-create-card">
    <div class="table-header">
      <h3 class="headline-sm">Registro Rápido de Cliente</h3>
      <button class="btn-icon" @click="$emit('cancel')"><i class="bi bi-x-lg"></i></button>
    </div>
    <div class="card-body">
      <div class="form-grid">
        <div class="form-group relative">
          <label class="label-caps">Razón Social *</label>
          <input v-model="client.name" class="form-control" type="text" placeholder="Ej. Empresa S.A.S" autocomplete="off" />
          <ul v-if="filteredClientSuggestions.length" class="suggestions-dropdown" style="width: 100%; top: 100%; position: absolute; z-index: 1000; background: white; border: 1px solid #ccc; max-height: 150px; overflow-y: auto; list-style: none; padding: 0; margin: 0;">
            <li v-for="sug in filteredClientSuggestions" :key="sug.ID" @click="selectClientSuggestion(sug)" class="suggestion-item" style="padding: 8px; cursor: pointer; border-bottom: 1px solid #eee;">
              <span class="suggestion-name" style="font-weight: bold; display: block;">{{ sug.Name }}</span>
              <span style="font-size: 0.8rem; color: #666;">NIT: {{ sug.Nit }}</span>
            </li>
          </ul>
        </div>
        <div class="form-group">
          <label class="label-caps">NIT *</label>
          <input v-model="client.nit" class="form-control" type="text" placeholder="Sin guiones" />
        </div>
        <div class="form-group">
          <label class="label-caps">Teléfono</label>
          <input v-model="client.phone" class="form-control" type="text" />
        </div>
        <div class="form-group">
          <label class="label-caps">Email</label>
          <input v-model="client.email" class="form-control" type="email" />
        </div>
        <div class="form-group">
          <label class="label-caps">Dirección</label>
          <input v-model="client.address" class="form-control" type="text" />
        </div>
        <div class="form-group">
          <label class="label-caps">ARL</label>
          <input v-model="client.arl" class="form-control" type="text" />
        </div>
        
        <div class="form-group full-width relative">
          <label class="label-caps">Representante Legal</label>
          <div class="d-flex align-items-center gap-2">
            <input v-model="searchQuery" class="form-control flex-grow-1" type="text" placeholder="Buscar representante..." autocomplete="off" />
            <button type="button" class="btn btn-outline-primary" style="padding: 8px 12px; border-radius: 4px;" @click="showLegalRepModal = true" title="Nuevo Representante Legal">
              <i class="bi bi-plus-lg"></i>
            </button>
          </div>
          <ul v-if="searchQuery && filteredSuggestions.length && searchQuery !== suggestions.find(s => s.ID === client.id_rep)?.Name" class="suggestions-dropdown" style="width: 100%; top: 100%; position: absolute; z-index: 1000; background: white; border: 1px solid #ccc; max-height: 150px; overflow-y: auto; list-style: none; padding: 0; margin: 0;">
            <li v-for="sug in filteredSuggestions" :key="sug.ID" @click="selectSuggestion(sug)" class="suggestion-item" style="padding: 8px; cursor: pointer; border-bottom: 1px solid #eee;">
              <span class="suggestion-name" style="font-weight: bold; display: block;">{{ sug.Name }}</span>
              <span style="font-size: 0.8rem; color: #666;">CC: {{ sug.Cc || sug.ID }}</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div class="form-actions">
        <button class="btn-ghost" @click="$emit('cancel')" :disabled="isSaving">Cancelar</button>
        <button class="btn-primary" @click="saveClient" :disabled="isSaving">
          <i class="bi bi-save" v-if="!isSaving"></i> 
          {{ isSaving ? 'Guardando...' : 'Guardar Cliente' }}
        </button>
      </div>
    </div>
    
    <ModalLegalRepCreate 
      :isOpen="showLegalRepModal" 
      @close="showLegalRepModal = false" 
      @created="handleLegalRepCreated" 
    />
  </div>
</template>

<style scoped>
.inline-create-card {
  margin-bottom: 24px;
  border: 1px solid #0052cc;
  box-shadow: 0 4px 12px rgba(0, 82, 204, 0.08);
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.full-width {
  grid-column: span 3;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-control {
  padding: 8px 12px;
  border: 1px solid #e1e2e4;
  border-radius: 4px;
  font-family: inherit;
  font-size: 14px;
  background-color: #fcfcfd;
}

.form-control:focus {
  border-color: #0052cc;
  background-color: #ffffff;
  outline: none;
  box-shadow: 0 0 0 3px rgba(0, 82, 204, 0.1);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #e1e2e4;
}

.relative { position: relative; }
</style>
