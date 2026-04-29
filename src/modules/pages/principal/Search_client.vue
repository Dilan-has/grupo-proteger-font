<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { search_affiliates_by_client_id } from '@/modules/script/search/search_affiliate'
import { search_client_Nit, search_all_clients } from '@/modules/script/search/search_client'
import { search_credentials } from '@/modules/script/search/search_credentials'
import { delete_credential, delete_affiliate, delete_client } from '@/modules/script/delete/delete'

import ClientInfoCard from '@/components/ClientInfoCard.vue'
import CredentialsTable from '@/components/CredentialsTable.vue'
import AffiliatesTable from '@/components/AffiliatesTable.vue'
import InlineClientCreate from '@/components/InlineClientCreate.vue'

// State
const nit = ref('')
const affiliate = ref<any[]>([])
const client = ref<any>(null)
const credentials = ref<any[]>([])
const searchQuery = ref('')
const suggestions = ref<any[]>([])
const isCreatingClient = ref(false)

// Pagination & Filtering
const currentPage = ref(1)
const itemsPerPage = 8
const filterStatus = ref('ALL')

// Computed
const filteredSuggestions = computed(() => {
  const query = (searchQuery.value || '').toLowerCase()
  if (!query || !Array.isArray(suggestions.value)) return []
  return suggestions.value.filter(s => (s.Name || '').toLowerCase().includes(query))
})

const filteredAffiliates = computed(() => {
  if (filterStatus.value === 'ALL') return affiliate.value
  return affiliate.value.filter(aff => aff.Status === filterStatus.value)
})

const totalPages = computed(() => {
  return Math.max(1, Math.ceil(filteredAffiliates.value.length / itemsPerPage))
})

const paginatedAffiliates = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredAffiliates.value.slice(start, start + itemsPerPage)
})

const activeAffiliatesCount = computed(() => {
  return affiliate.value.filter(a => a.Status === 'ACTIVE').length
})

watch(filterStatus, () => {
  currentPage.value = 1
})

// Methods
const fetchAllClients = async () => {
  try {
    suggestions.value = await search_all_clients()
  } catch (error) {
    console.error('Error fetching all clients:', error)
  }
}

const performSearch = async () => {
  if (!nit.value) return
  
  try {
    client.value = await search_client_Nit(nit.value)
    
    if (client.value && client.value.id) {
      affiliate.value = await search_affiliates_by_client_id(Number(client.value.id)) || []
      credentials.value = await search_credentials(Number(client.value.id)) || []
    } else {
      client.value = null
      affiliate.value = []
      credentials.value = []
    }
    currentPage.value = 1
  } catch (error) {
    console.error('Error during search:', error)
  }
}

const handleManualSearch = async () => {
  if (searchQuery.value) {
    nit.value = searchQuery.value
    await performSearch()
  }
}

const selectSuggestion = async (suggestion: any) => {
  searchQuery.value = suggestion.Nit || suggestion.Name
  nit.value = suggestion.Nit
  await performSearch()
}

const changePage = (page: number) => {
  if (page > 0 && page <= totalPages.value) {
    currentPage.value = page
  }
}

// Actions


const createNewClient = () => {
  isCreatingClient.value = true
}

const handleClientCreated = async (newNit: string) => {
  isCreatingClient.value = false
  searchQuery.value = newNit
  nit.value = newNit
  await performSearch()
  await fetchAllClients() // Refresh suggestions
}

const handleAffiliateCreated = async () => {
  await performSearch()
}

const handleClientRefresh = async () => {
  if (client.value?.id) {
    client.value = await search_client_Nit(nit.value)
  }
}

const handleCredentialRefresh = async () => {
  if (client.value?.id) {
    credentials.value = await search_credentials(client.value.id) || []
  }
}

const deleteAffiliateAction = async (id: number) => {
  if (confirm('¿Estás seguro de eliminar este afiliado?')) {
    await delete_affiliate(id)
    performSearch()
  }
}

const deleteClientAction = async (id: number) => {
  if (confirm('¿Estás seguro de eliminar este cliente?')) {
    await delete_client(id)
    performSearch()
  }
}

const deleteCredentialAction = async (id: number) => {
  if (confirm('¿Estás seguro de eliminar esta credencial?')) {
    await delete_credential(id)
    performSearch()
  }
}

onMounted(() => {
  fetchAllClients()
})
</script>

<template>
  <div class="dashboard-container">
    <div class="dashboard-content">
      <div class="page-header">
        <div class="header-text">
          <h1 class="headline-md">Panel de Cliente</h1>
          <p class="body-md text-dim">Administra la razón social, afiliados vinculados y sus credenciales.</p>
        </div>
        <div class="header-actions">
          <div class="search-container">
            <i class="bi bi-search search-icon" @click="handleManualSearch" style="cursor: pointer;"></i>
            <input 
              v-model="searchQuery"
              @keyup.enter="handleManualSearch"
              type="text" 
              class="search-input" 
              placeholder="Buscar clientes por NIT o Nombre..."
            />
            <ul v-if="filteredSuggestions.length" class="suggestions-dropdown">
              <li 
                v-for="(suggestion, index) in filteredSuggestions" 
                :key="index" 
                @click="selectSuggestion(suggestion)"
                class="suggestion-item"
              >
                <span class="suggestion-name">{{ suggestion.Name }}</span>
                <span class="suggestion-cc">NIT: {{ suggestion.Nit }}</span>
              </li>
            </ul>
          </div>
          <button class="btn-primary" @click="createNewClient" v-if="!isCreatingClient">
            <i class="bi bi-plus"></i> Registrar Cliente
          </button>
        </div>
      </div>

      <!-- Quick Create Section -->
      <InlineClientCreate 
        v-if="isCreatingClient" 
        @cancel="isCreatingClient = false" 
        @created="handleClientCreated" 
      />

      <div class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label label-caps">Total Afiliados</span>
          <div class="kpi-value-row">
            <span class="headline-xl">{{ affiliate.length }}</span>
          </div>
        </div>
        <div class="kpi-card">
          <span class="kpi-label label-caps">Afiliados Activos</span>
          <div class="kpi-value-row">
            <span class="headline-xl">{{ activeAffiliatesCount }}</span>
            <span class="kpi-indicator positive" v-if="affiliate.length > 0">
              {{ Math.round((activeAffiliatesCount / affiliate.length) * 100) }}%
            </span>
          </div>
        </div>
        <div class="kpi-card">
          <span class="kpi-label label-caps">Credenciales Asignadas</span>
          <div class="kpi-value-row">
            <span class="headline-xl">{{ credentials.length }}</span>
          </div>
        </div>
      </div>

      <div class="secondary-grid mb-4">
        <ClientInfoCard 
          :client="client" 
          @delete="deleteClientAction"
          @refresh="handleClientRefresh"
        />

        <CredentialsTable 
          :credentials="credentials" 
          :client="client"
          @delete="deleteCredentialAction"
          @refresh="handleCredentialRefresh"
        />
      </div>

      <AffiliatesTable 
        :affiliates="paginatedAffiliates" 
        :client="client"
        :showFilter="true"
        v-model:filterStatus="filterStatus"
        @delete="deleteAffiliateAction"
        @refresh="handleAffiliateCreated"
      >
        <template #footer>
          <div class="pagination-footer" v-if="totalPages > 1">
            <button 
              class="btn-ghost" 
              :disabled="currentPage === 1" 
              @click="changePage(currentPage - 1)">
              Anterior
            </button>
            <div class="page-numbers body-md">
              Página {{ currentPage }} de {{ totalPages }}
            </div>
            <button 
              class="btn-ghost" 
              :disabled="currentPage === totalPages" 
              @click="changePage(currentPage + 1)">
              Siguiente
            </button>
          </div>
        </template>
      </AffiliatesTable>

    </div>
  </div>
</template>
