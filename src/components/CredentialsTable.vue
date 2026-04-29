<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { createCredential } from '@/modules/script/create/create_credential'
import { updateCredential } from '@/modules/script/edit/edit_credential'
import { search_organizations } from '@/modules/script/search/search_organization'

const props = defineProps<{
  credentials: any[],
  client: any
}>()

const emit = defineEmits(['delete', 'refresh'])

const isCreating = ref(false)
const isSaving = ref(false)
const organizations = ref<any[]>([])

const newCredential = ref({
  organization_id: '',
  user: '',
  password: '',
  id_client: ''
})

const editingId = ref<number | null>(null)
const editData = ref<any>({})
const visiblePasswords = ref<number[]>([])

const loadOrganizations = async () => {
  try {
    const data = await search_organizations()
    organizations.value = Array.isArray(data) ? data : (data && typeof data === 'object' ? (data.data || Object.values(data).find(Array.isArray) || []) : [])
  } catch (error) {
    console.error('Error loading organizations:', error)
    organizations.value = []
  }
}

onMounted(() => {
  loadOrganizations()
})

const getOrgInfo = (id: number) => {
  if (!id) return { name: 'Sin asignar', link: '#' }
  return organizations.value.find(org => (org.id || org.Id) === id) || { name: 'Desconocida', link: '#' }
}

const togglePassword = (id: number) => {
  const index = visiblePasswords.value.indexOf(id)
  if (index > -1) {
    visiblePasswords.value.splice(index, 1)
  } else {
    visiblePasswords.value.push(id)
  }
}

const formatUrl = (url: string) => {
  if (!url || url === '#') return '#'
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  return `https://${url}`
}

const copyPassword = async (password: string) => {
  if (!password) return
  try {
    await navigator.clipboard.writeText(password)
  } catch (err) {
    console.error('Error al copiar:', err)
  }
}

const startCreate = () => {
  isCreating.value = true
  newCredential.value = {
    organization_id: '',
    user: '',
    password: '',
    id_client: props.client.id
  }
}

const cancelCreate = () => {
  isCreating.value = false
}

const saveCredential = async () => {
  if (!newCredential.value.organization_id || !newCredential.value.user) {
    alert("Organización y Usuario obligatorios")
    return
  }
  isSaving.value = true
  try {
    // Aseguramos que el id_client sea número
    const payload = {
      ...newCredential.value,
      organization_id: Number(newCredential.value.organization_id),
      id_client: Number(newCredential.value.id_client)
    }
    await createCredential(payload)
    isCreating.value = false
    emit('refresh')
  } catch (error) {
    console.error(error)
  } finally {
    isSaving.value = false
  }
}

const startEdit = (cred: any) => {
  editingId.value = cred.id || cred.Id
  editData.value = {
    id: cred.id || cred.Id,
    organization_id: cred.organization_id || cred.OrganizationId,
    user: cred.user || cred.User,
    password: cred.password || cred.Password || '',
    id_client: props.client.id || props.client.Id
  }
}

const cancelEdit = () => {
  editingId.value = null
}

const saveEdit = async () => {
  isSaving.value = true
  try {
    const payload = {
      ...editData.value,
      organization_id: Number(editData.value.organization_id),
      id_client: Number(editData.value.id_client)
    }
    await updateCredential(payload)
    editingId.value = null
    emit('refresh')
  } catch (error) {
    console.error(error)
  } finally {
    isSaving.value = false
  }
}
</script>

<template>
  <div class="data-card">
    <div class="table-header">
      <h3 class="headline-sm">Credenciales</h3>
      <button v-if="client && !isCreating" class="btn-ghost" @click="startCreate">
        <i class="bi bi-plus"></i> Nueva
      </button>
    </div>
    <div class="table-responsive">
      <table class="data-table small">
        <thead>
          <tr>
            <th><span class="label-caps">Organización</span></th>
            <th><span class="label-caps">Link</span></th>
            <th><span class="label-caps">Usuario</span></th>
            <th><span class="label-caps">Contraseña</span></th>
            <th><span class="label-caps align-right">Acciones</span></th>
          </tr>
        </thead>
        <tbody>
          <!-- Inline Create Row -->
          <tr v-if="isCreating">
            <td>
              <select v-model="newCredential.organization_id" class="form-control" style="width: 100%">
                <option value="" disabled>Seleccionar Org</option>
                <option v-for="org in organizations" :key="org.id" :value="org.id">
                  {{ org.name }}
                </option>
              </select>
            </td>
            <td>
              <span class="text-dim" style="font-size: 0.8rem;">
                {{ formatUrl(getOrgInfo(Number(newCredential.organization_id)).link) }}
              </span>
            </td>
            <td><input v-model="newCredential.user" class="form-control" type="text" placeholder="User" style="width: 100%" /></td>
            <td><input v-model="newCredential.password" class="form-control" type="text" placeholder="Pass" style="width: 100%" /></td>
            <td class="align-right">
              <div class="actions-cell">
                <button class="btn-icon" @click="cancelCreate"><i class="bi bi-x-lg"></i></button>
                <button class="btn-icon" style="color: #0c56d0;" @click="saveCredential"><i class="bi bi-check-lg"></i></button>
              </div>
            </td>
          </tr>

          <tr v-for="cred in credentials" :key="cred.id || cred.Id">
            <template v-if="editingId === (cred.id || cred.Id)">
              <td>
                <select v-model="editData.organization_id" class="form-control" style="width: 100%">
                  <option v-for="org in organizations" :key="org.id || org.Id" :value="org.id || org.Id">
                    {{ org.name || org.Name }}
                  </option>
                </select>
              </td>
              <td>
                <span class="text-dim" style="font-size: 0.8rem;">
                  {{ formatUrl(getOrgInfo(Number(editData.organization_id)).link) }}
                </span>
              </td>
              <td><input v-model="editData.user" class="form-control" type="text" style="width: 100%" /></td>
              <td><input v-model="editData.password" class="form-control" type="text" placeholder="Nueva..." style="width: 100%" /></td>
              <td class="align-right">
                <div class="actions-cell">
                  <button class="btn-icon" @click="cancelEdit"><i class="bi bi-x-lg"></i></button>
                  <button class="btn-icon" style="color: #0c56d0;" @click="saveEdit"><i class="bi bi-check-lg"></i></button>
                </div>
              </td>
            </template>
            <template v-else>
              <td>
                <span class="body-md strong">{{ getOrgInfo(cred.organization_id || cred.OrganizationId).name }}</span>
              </td>
              <td>
                <a v-if="getOrgInfo(cred.organization_id || cred.OrganizationId).link && getOrgInfo(cred.organization_id || cred.OrganizationId).link !== '#'" 
                   :href="formatUrl(getOrgInfo(cred.organization_id || cred.OrganizationId).link)" 
                   target="_blank" 
                   class="btn-link-action"
                >
                  <i class="bi bi-link-45deg"></i> Visitar
                </a>
                <span v-else class="text-dim">--</span>
              </td>
              <td><span class="body-md">{{ cred.user || cred.User }}</span></td>
              <td>
                <span class="body-md text-dim" style="font-family: monospace;">
                  {{ visiblePasswords.includes(cred.id || cred.Id) ? (cred.password || cred.Password) : '••••••••' }}
                </span>
              </td>
              <td class="align-right">
                <div class="actions-cell">
                  <button class="btn-icon" @click="togglePassword(cred.id || cred.Id)" :title="visiblePasswords.includes(cred.id || cred.Id) ? 'Ocultar' : 'Mostrar'">
                    <i :class="visiblePasswords.includes(cred.id || cred.Id) ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                  </button>
                  <button class="btn-icon" @click="copyPassword(cred.password || cred.Password)" title="Copiar contraseña">
                    <i class="bi bi-clipboard"></i>
                  </button>
                  <button class="btn-icon" @click="startEdit(cred)" title="Editar">
                    <i class="bi bi-pencil"></i>
                  </button>
                  <button class="btn-icon text-error" @click="$emit('delete', cred.id || cred.Id)" title="Eliminar">
                    <i class="bi bi-trash"></i>
                  </button>
                </div>
              </td>
            </template>
          </tr>
          <tr v-if="credentials.length === 0 && !isCreating">
            <td colspan="4" class="empty-state body-md text-dim">
              {{ client ? 'Sin credenciales asignadas.' : 'Busca un cliente primero.' }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.form-control {
  padding: 4px 8px;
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

.btn-link-action {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #0052cc;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.85rem;
  padding: 4px 8px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.btn-link-action:hover {
  background-color: rgba(0, 82, 204, 0.05);
  text-decoration: underline;
}
</style>
