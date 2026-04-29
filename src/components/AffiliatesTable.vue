<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { createAffiliate } from '@/modules/script/create/create_affiliate'
import { updateAffiliate } from '@/modules/script/edit/edit_affiliate'
import { search_all_clients } from '@/modules/script/search/search_client'
import { search_affiliate_history } from '@/modules/script/search/search_history'

const props = defineProps<{
  affiliates: any[],
  client: any,
  showFilter?: boolean,
  filterStatus?: string
}>()

const emit = defineEmits(['edit', 'delete', 'refresh', 'update:filterStatus'])

const formatDate = (dateStr: string) => {
  if (!dateStr || typeof dateStr !== 'string') return '--'
  return dateStr.split('T')[0].split(' ')[0]
}

const onFilterChange = (event: Event) => {
  emit('update:filterStatus', (event.target as HTMLSelectElement).value)
}

const isCreating = ref(false)
const isSaving = ref(false)
const newAffiliate = ref({
  name: '', cc: '', eps: '', status: 'ACTIVE', id_client: '',
  pension: '', risk: '', caja: '', entry_date: '', birthdate: '', last_payment_date: ''
})

const clientSearchQuery = ref('')
const clientSuggestions = ref<any[]>([])

const filteredClientSuggestions = computed(() => {
  const query = (clientSearchQuery.value || '').toLowerCase()
  if (!query || !Array.isArray(clientSuggestions.value)) return []
  return clientSuggestions.value.filter(s => (s.Name || '').toLowerCase().includes(query))
})

const selectClientSuggestion = (sug: any) => {
  newAffiliate.value.id_client = sug.ID
  clientSearchQuery.value = sug.Name
}

const showClientSuggestions = computed(() => {
  if (props.client) return false
  if (!clientSearchQuery.value) return false
  if (!filteredClientSuggestions.value.length) return false
  const selected = clientSuggestions.value.find(c => c.ID === newAffiliate.value.id_client)
  return clientSearchQuery.value !== selected?.Name
})

const startCreate = () => {
  if (props.client) {
    newAffiliate.value.id_client = props.client.id
    clientSearchQuery.value = props.client.name
  }
  isCreating.value = true
}

const cancelCreate = () => {
  isCreating.value = false
  newAffiliate.value = {
    name: '', cc: '', eps: '', status: 'ACTIVE', id_client: '',
    pension: '', risk: '', caja: '', entry_date: '', birthdate: '', last_payment_date: ''
  }
}

const saveAffiliate = async () => {
  if (!newAffiliate.value.name || !newAffiliate.value.cc || !newAffiliate.value.id_client) {
    alert("Nombre, Cédula y Cliente son obligatorios.")
    return
  }
  isSaving.value = true
  try {
    await createAffiliate(newAffiliate.value)
    emit('refresh', newAffiliate.value.cc)
    cancelCreate()
  } catch(e) {
    console.error(e)
    alert("Error al guardar afiliado")
  } finally {
    isSaving.value = false
  }
}

const editingId = ref<number | null>(null)
const editData = ref<any>({})

const startEdit = (aff: any) => {
  editingId.value = aff.ID || aff.id
  // Parse date string for date input if needed.
  const parsedPayment = (aff.LastPaymentDate || aff.last_payment_date) ? (aff.LastPaymentDate || aff.last_payment_date).split('T')[0].split(' ')[0] : ''
  const parsedEntry = (aff.entry_date || aff.EntryDate || aff.Income) ? (aff.entry_date || aff.EntryDate || aff.Income).split('T')[0].split(' ')[0] : ''
  editData.value = { ...aff, LastPaymentDate: parsedPayment, entry_date: parsedEntry }
}

const cancelEdit = () => {
  editingId.value = null
  editData.value = {}
}

const saveEdit = async () => {
  if (isSaving.value) return
  isSaving.value = true
  try {
    const payload = {
      id: editData.value.ID || editData.value.id,
      name: editData.value.Name || editData.value.name,
      cc: editData.value.Cc || editData.value.cc,
      eps: editData.value.Eps || editData.value.eps,
      status: editData.value.Status || editData.value.status,
      id_client: editData.value.IdClient || editData.value.id_client,
      pension: editData.value.Pension || editData.value.pension,
      risk: editData.value.Risk || editData.value.risk,
      caja: editData.value.Caja || editData.value.caja,
      entry_date: editData.value.entry_date || editData.value.EntryDate || editData.value.Income,
      birthdate: editData.value.Birthdate || editData.value.birthdate,
      last_payment_date: editData.value.LastPaymentDate || editData.value.last_payment_date
    }
    
    await updateAffiliate(payload)
    editingId.value = null
    emit('refresh')
  } catch(e) {
    console.error('Error al actualizar afiliado:', e)
    alert("Error al actualizar afiliado")
  } finally {
    isSaving.value = false
  }
}

onMounted(async () => {
  try {
    clientSuggestions.value = await search_all_clients()
  } catch (e) {
    console.error(e)
  }
})

// Retire Logic
const isRetiring = ref(false)
const retiringAffiliate = ref<any>(null)
const retireDate = ref(new Date().toISOString().split('T')[0])

const startRetire = (aff: any) => {
  retiringAffiliate.value = aff
  isRetiring.value = true
}

const cancelRetire = () => {
  isRetiring.value = false
  retiringAffiliate.value = null
}

const confirmRetire = async () => {
  if (!retireDate.value) return
  isSaving.value = true
  try {
    const aff = retiringAffiliate.value
    const payload = {
      id: aff.ID || aff.id,
      name: aff.Name || aff.name,
      cc: aff.Cc || aff.cc,
      eps: aff.Eps || aff.eps,
      status: 'RETIRED',
      id_client: aff.IdClient || aff.id_client,
      pension: aff.Pension || aff.pension,
      risk: aff.Risk || aff.risk,
      caja: aff.Caja || aff.caja,
      entry_date: aff.entry_date || aff.EntryDate || aff.Income,
      birthdate: aff.Birthdate || aff.birthdate,
      last_payment_date: aff.LastPaymentDate || aff.last_payment_date,
      end_date: retireDate.value
    }
    
    await updateAffiliate(payload)
    isRetiring.value = false
    emit('refresh')
  } catch (e) {
    console.error('Error al retirar afiliado:', e)
    alert("Error al procesar el retiro")
  } finally {
    isSaving.value = false
  }
}

// History Logic
const isShowingHistory = ref(false)
const historyData = ref<any>(null)
const loadingHistory = ref(false)

const showHistory = async (aff: any) => {
  isShowingHistory.value = true
  loadingHistory.value = true
  historyData.value = null
  try {
    const data = await search_affiliate_history(aff.ID || aff.id)
    historyData.value = data
  } catch (e) {
    console.error(e)
  } finally {
    loadingHistory.value = false
  }
}

const closeHistory = () => {
  isShowingHistory.value = false
  historyData.value = null
}
</script>

<template>
  <div class="data-card">
    <div class="table-header">
      <div class="filter-controls">
        <select v-if="showFilter" :value="filterStatus" @change="onFilterChange" class="custom-select body-md">
          <option value="ALL">Todos los estados</option>
          <option value="ACTIVE">Activos</option>
          <option value="RETIRED">Inactivos</option>
        </select>
        <div v-else>
          <button class="btn-ghost"><i class="bi bi-filter"></i> Filtros</button>
          <button class="btn-ghost"><i class="bi bi-sort-down"></i> Ordenar</button>
        </div>
      </div>
      <button class="btn-ghost" @click="startCreate" v-if="!isCreating">
        <i class="bi bi-plus"></i> Añadir Afiliado
      </button>
    </div>
    
    <div class="table-responsive">
      <table class="data-table">
        <thead>
          <tr>
            <th><span class="label-caps">Nombre</span></th>
            <th><span class="label-caps">Cédula</span></th>
            <th><span class="label-caps">EPS</span></th>
            <th><span class="label-caps">Pensión / Riesgo</span></th>
            <th><span class="label-caps">Ingreso</span></th>
            <th><span class="label-caps">Último Pago</span></th>
            <th><span class="label-caps">Estado</span></th>
            <th><span class="label-caps align-right">Acciones</span></th>
          </tr>
        </thead>
        <tbody>
          <!-- Inline Create Row -->
          <tr v-if="isCreating" class="inline-create-row">
            <td colspan="8">
              <div class="inline-form-container data-card">
                <h4 class="headline-sm" style="margin-bottom: 16px;">Nuevo Afiliado</h4>
                <div class="form-grid compact">
                  <div class="form-group"><label class="label-caps">Nombre *</label><input v-model="newAffiliate.name" class="form-control" type="text" /></div>
                  <div class="form-group"><label class="label-caps">Cédula *</label><input v-model="newAffiliate.cc" class="form-control" type="text" /></div>
                  <div class="form-group"><label class="label-caps">EPS</label><input v-model="newAffiliate.eps" class="form-control" type="text" /></div>
                  <div class="form-group">
                    <label class="label-caps">Estado</label>
                    <select v-model="newAffiliate.status" class="form-control custom-select">
                      <option value="ACTIVE">Activo</option>
                      <option value="RETIRED">Inactivo</option>
                    </select>
                  </div>
                  <div class="form-group relative">
                    <label class="label-caps">Cliente *</label>
                    <input v-model="clientSearchQuery" class="form-control" type="text" :disabled="!!props.client" placeholder="Buscar..." />
                    <ul v-if="showClientSuggestions" class="suggestions-dropdown inline-dropdown">
                      <li v-for="sug in filteredClientSuggestions" :key="sug.ID" @click="selectClientSuggestion(sug)" class="suggestion-item">
                        <span class="suggestion-name">{{ sug.Name }}</span>
                      </li>
                    </ul>
                  </div>
                  <div class="form-group"><label class="label-caps">Pensión</label><input v-model="newAffiliate.pension" class="form-control" type="text" /></div>
                  <div class="form-group">
                    <label class="label-caps">Riesgo</label>
                    <select v-model="newAffiliate.risk" class="form-control custom-select">
                      <option value="">Seleccione</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label class="label-caps">Caja</label>
                    <select v-model="newAffiliate.caja" class="form-control custom-select">
                      <option value="">Seleccione</option>
                      <option value="Caja 1">Caja 1</option>
                      <option value="Caja 2">Caja 2</option>
                      <option value="Caja 3">Caja 3</option>
                    </select>
                  </div>
                  <div class="form-group"><label class="label-caps">Ingreso</label><input v-model="newAffiliate.entry_date" class="form-control" type="date" /></div>
                  <div class="form-group"><label class="label-caps">Nacimiento</label><input v-model="newAffiliate.birthdate" class="form-control" type="date" /></div>
                  <div class="form-group"><label class="label-caps">Último Pago</label><input v-model="newAffiliate.last_payment_date" class="form-control" type="date" /></div>
                </div>
                <div class="form-actions">
                  <button class="btn-ghost" @click="cancelCreate" :disabled="isSaving">Cancelar</button>
                  <button class="btn-primary" @click="saveAffiliate" :disabled="isSaving">
                    <i class="bi bi-save" v-if="!isSaving"></i> {{ isSaving ? 'Guardando...' : 'Guardar Afiliado' }}
                  </button>
                </div>
              </div>
            </td>
          </tr>

          <tr v-for="aff in affiliates" :key="aff.ID || aff.id">
            <template v-if="editingId === (aff.ID || aff.id)">
              <td><input v-model="editData.Name" class="form-control" type="text" style="width: 140px;" /></td>
              <td><input v-model="editData.Cc" class="form-control" type="text" style="width: 100px;" /></td>
              <td><input v-model="editData.Eps" class="form-control" type="text" style="width: 100px;" /></td>
              <td>
                <input v-model="editData.Pension" class="form-control" type="text" placeholder="Pensión" style="width: 80px; margin-bottom: 4px;" />
                <select v-model="editData.Risk" class="form-control custom-select" style="width: 80px;">
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                </select>
              </td>
              <td><input v-model="editData.entry_date" class="form-control" type="date" style="width: 130px;" /></td>
              <td><input v-model="editData.LastPaymentDate" class="form-control" type="date" style="width: 130px;" /></td>
              <td>
                <select v-model="editData.Status" class="form-control custom-select" style="width: 100px;">
                  <option value="ACTIVE">Activo</option>
                  <option value="RETIRED">Inactivo</option>
                </select>
              </td>
              <td class="align-right">
                <div class="actions-cell">
                  <button class="btn-icon" @click="cancelEdit" title="Cancelar">
                    <i class="bi bi-x-lg"></i>
                  </button>
                  <button class="btn-icon" style="color: #0c56d0;" @click="saveEdit" title="Guardar">
                    <i class="bi bi-check-lg"></i>
                  </button>
                </div>
              </td>
            </template>
            <template v-else>
              <td>
                <div class="user-cell">
                  <div class="avatar">{{ (aff.Name || aff.name || '').substring(0, 2).toUpperCase() }}</div>
                  <span class="body-md strong">{{ aff.Name || aff.name }}</span>
                </div>
              </td>
              <td><span class="body-md">{{ aff.Cc || aff.cc }}</span></td>
              <td><span class="body-md text-dim">{{ aff.Eps || aff.eps }}</span></td>
              <td><span class="body-md">{{ aff.Pension || aff.pension }} / {{ aff.Risk || aff.risk }}</span></td>
              <td><span class="body-md strong text-dim">{{ formatDate(aff.entry_date || aff.EntryDate || aff.Income) }}</span></td>
              <td><span class="body-md strong text-dim">{{ formatDate(aff.LastPaymentDate || aff.last_payment_date) }}</span></td>
              <td>
                <span class="badge" :class="(aff.Status || aff.status) === 'ACTIVE' ? 'badge-success' : 'badge-danger'">
                  {{ (aff.Status || aff.status) === 'ACTIVE' ? 'Activo' : 'Inactivo' }}
                </span>
              </td>
              <td class="align-right">
                <div class="actions-cell">
                  <button class="btn-icon" @click="startEdit(aff)" title="Editar">
                    <i class="bi bi-pencil"></i>
                  </button>
                  <button class="btn-icon text-accent" @click="showHistory(aff)" title="Ver Historial">
                    <i class="bi bi-clock-history"></i>
                  </button>
                  <button class="btn-icon text-warning" @click="startRetire(aff)" title="Retiro" v-if="aff.Status === 'ACTIVE' || aff.status === 'ACTIVE'">
                    <i class="bi bi-person-dash"></i>
                  </button>
                  <button class="btn-icon text-error" @click="$emit('delete', aff.ID || aff.id)" title="Eliminar">
                    <i class="bi bi-trash"></i>
                  </button>
                </div>
              </td>
            </template>
          </tr>
          <tr v-if="!affiliates || affiliates.length === 0">
            <td colspan="8" class="empty-state body-md text-dim">
              {{ client ? 'No hay afiliados vinculados a este cliente.' : 'Realiza una búsqueda.' }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Retire Modal -->
    <div v-if="isRetiring" class="modal-backdrop" @click.self="cancelRetire">
      <div class="modal-container form-card" style="max-width: 400px;">
        <div class="table-header d-flex justify-content-between align-items-center">
          <h3 class="headline-sm m-0">Registrar Retiro</h3>
          <button class="btn-icon" @click="cancelRetire"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="card-body">
          <p class="body-md text-dim mb-4">Ingresa la fecha de retiro para <strong>{{ retiringAffiliate?.Name || retiringAffiliate?.name }}</strong>.</p>
          <div class="form-group mb-4">
            <label class="label-caps">Fecha de Retiro</label>
            <input v-model="retireDate" type="date" class="form-control" />
          </div>
          <div class="form-actions" style="margin-top: 0; padding-top: 16px;">
            <button class="btn-ghost" @click="cancelRetire" :disabled="isSaving">Cancelar</button>
            <button class="btn-primary" @click="confirmRetire" :disabled="isSaving" style="background-color: #f59e0b; border-color: #f59e0b;">
              {{ isSaving ? 'Procesando...' : 'Confirmar Retiro' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- History Modal -->
    <div v-if="isShowingHistory" class="modal-backdrop" @click.self="closeHistory">
      <div class="modal-container form-card" style="max-width: 500px;">
        <div class="table-header d-flex justify-content-between align-items-center">
          <h3 class="headline-sm m-0">Historial de Afiliado</h3>
          <button class="btn-icon" @click="closeHistory"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="card-body">
          <div v-if="loadingHistory" class="text-center py-4">
            <div class="spinner-border text-primary" role="status">
              <span class="visually-hidden">Cargando...</span>
            </div>
            <p class="body-md text-dim mt-2">Cargando historial...</p>
          </div>
          <div v-else-if="historyData">
            <div class="mb-4">
              <h4 class="body-lg strong m-0">{{ historyData.name }}</h4>
              <p class="body-sm text-dim">C.C. {{ historyData.cc }}</p>
            </div>
            
            <div class="history-timeline">
              <div v-for="(item, idx) in historyData.history" :key="idx" class="timeline-item">
                <div class="timeline-dot" :class="item.end_date ? 'bg-retired' : 'bg-active'"></div>
                <div class="timeline-content">
                  <div class="d-flex justify-content-between">
                    <span class="body-md strong">Ingreso: {{ formatDate(item.entry_date) }}</span>
                    <span v-if="item.end_date" class="body-md text-error strong">Retiro: {{ formatDate(item.end_date) }}</span>
                    <span v-else class="badge badge-success">Activo</span>
                  </div>
                </div>
              </div>
              <div v-if="!historyData.history || historyData.history.length === 0" class="text-center py-4 text-dim">
                No hay registros históricos para este afiliado.
              </div>
            </div>
          </div>
          <div class="form-actions">
            <button class="btn-primary" @click="closeHistory">Cerrar</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Slot for pagination if needed -->
    <slot name="footer"></slot>
  </div>
</template>

<style scoped>
.inline-create-row td {
  padding: 16px 24px;
  background-color: #f8f9fb;
  border-bottom: 2px solid #0052cc;
}

.inline-form-container {
  padding: 24px;
  background: white;
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

.form-grid.compact {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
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

.inline-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 50;
  margin-top: 4px;
}

/* Modal Styles */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(2px);
}

.modal-container {
  width: 100%;
  background: white;
  border-radius: 8px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  animation: modalIn 0.3s ease-out;
}

@keyframes modalIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

.card-body {
  padding: 24px;
}

.history-timeline {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-height: 400px;
  overflow-y: auto;
  padding-right: 8px;
}

.timeline-item {
  display: flex;
  gap: 16px;
  padding-left: 8px;
  position: relative;
}

.timeline-item:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 12px;
  top: 16px;
  bottom: -16px;
  width: 2px;
  background: #e1e2e4;
}

.timeline-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-top: 6px;
  flex-shrink: 0;
  z-index: 1;
}

.bg-active { background-color: #10b981; box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1); }
.bg-retired { background-color: #ef4444; box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1); }

.timeline-content {
  flex-grow: 1;
  padding-bottom: 8px;
}

.text-accent { color: #0052cc; }
</style>
