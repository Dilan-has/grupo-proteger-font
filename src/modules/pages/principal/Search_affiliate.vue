<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { search_affiliate, search_affiliates } from '@/modules/script/search/search_affiliate'
import { search_client } from '@/modules/script/search/search_client'
import { search_credentials } from '@/modules/script/search/search_credentials'
import { delete_affiliate, delete_client, delete_credential } from '@/modules/script/delete/delete'

import ClientInfoCard from '@/components/ClientInfoCard.vue'
import CredentialsTable from '@/components/CredentialsTable.vue'
import AffiliatesTable from '@/components/AffiliatesTable.vue'

// State
const cc = ref('')
const affiliate = ref<any[] | null>(null)
const client = ref<any>(null)
const credentials = ref<any[]>([])
const searchQuery = ref('')
const suggestions = ref<any[]>([])

// Computed
const filteredSuggestions = computed(() => {
  const query = searchQuery.value.toLowerCase()
  if (!query || !Array.isArray(suggestions.value)) return []
  return suggestions.value.filter(s => (s.Name || '').toLowerCase().includes(query))
})

const activeAffiliatesCount = computed(() => {
  if (!affiliate.value) return 0
  return affiliate.value.filter(a => a.Status === 'ACTIVE').length
})

const totalAffiliatesCount = computed(() => {
  if (!affiliate.value) return 0
  return affiliate.value.length
})

// Methods
const fetchAllAffiliates = async () => {
  try {
    suggestions.value = await search_affiliates()
  } catch (error) {
    console.error('Error fetching affiliates:', error)
  }
}

const performSearch = async () => {
  if (!cc.value) return;
  try {
    const result = await search_affiliate(cc.value)
    affiliate.value = Array.isArray(result) ? result : [result]
    
    if (affiliate.value.length > 0) {
      await fetchClient(affiliate.value[0].IdClient)
    } else {
      client.value = null;
      credentials.value = [];
    }
  } catch (error) {
    console.error('Error during search:', error)
  }
}

const handleManualSearch = async () => {
  if (searchQuery.value) {
    cc.value = searchQuery.value;
    await performSearch();
  }
}

const selectSuggestion = async (suggestion: any) => {
  searchQuery.value = suggestion.Cc
  cc.value = suggestion.Cc
  await performSearch()
}

const fetchClient = async (idClient: number | string) => {
  if (idClient) {
    client.value = await search_client(Number(idClient))
    if (client.value?.id) {
      credentials.value = await search_credentials(Number(client.value.id))
    }
  }
}

const deleteAffiliateAction = async (id: number) => {
  if (confirm('¿Estás seguro de eliminar este afiliado?')) {
    await delete_affiliate(id)
    performSearch()
  }
}

const handleAffiliateCreated = async (newCc: string) => {
  searchQuery.value = newCc
  cc.value = newCc
  await performSearch()
  await fetchAllAffiliates()
}

const handleClientRefresh = async () => {
  if (client.value?.id) {
    await fetchClient(client.value.id)
  }
}

const deleteClientAction = async (id: number) => {
  if (confirm('¿Estás seguro de eliminar este cliente?')) {
    await delete_client(id)
    performSearch()
  }
}

const handleCredentialRefresh = async () => {
  if (client.value?.id) {
    credentials.value = await search_credentials(client.value.id)
  }
}

const deleteCredentialAction = async (id: number) => {
  if (confirm('¿Estás seguro de eliminar esta credencial?')) {
    await delete_credential(id)
    performSearch()
  }
}


onMounted(() => {
  fetchAllAffiliates()
})
</script>

<template>
  <div class="dashboard-container">
    <div class="dashboard-content">
      <div class="page-header">
        <div class="header-text">
          <h1 class="headline-md">Resultados del Afiliado</h1>
          <p class="body-md text-dim">Administra la información del afiliado, cliente relacionado y credenciales.</p>
        </div>
        <div class="header-actions">
          <div class="search-container">
            <i class="bi bi-search search-icon" @click="handleManualSearch" style="cursor: pointer;"></i>
            <input 
              v-model="searchQuery"
              @keyup.enter="handleManualSearch"
              type="text" 
              class="search-input" 
              placeholder="Buscar afiliados, cédula..."
            />
            <ul v-if="filteredSuggestions.length" class="suggestions-dropdown">
              <li 
                v-for="(suggestion, index) in filteredSuggestions" 
                :key="index" 
                @click="selectSuggestion(suggestion)"
                class="suggestion-item"
              >
                <span class="suggestion-name">{{ suggestion.Name }}</span>
                <span class="suggestion-cc">{{ suggestion.Cc }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label label-caps">Total Resultados</span>
          <div class="kpi-value-row">
            <span class="headline-xl">{{ totalAffiliatesCount }}</span>
          </div>
        </div>
        <div class="kpi-card">
          <span class="kpi-label label-caps">Afiliados Activos</span>
          <div class="kpi-value-row">
            <span class="headline-xl">{{ activeAffiliatesCount }}</span>
            <span class="kpi-indicator positive">+100%</span>
          </div>
        </div>
        <div class="kpi-card">
          <span class="kpi-label label-caps">Estado del Cliente</span>
          <div class="kpi-value-row">
            <span class="headline-xl">{{ client ? 'Vinculado' : 'Pendiente' }}</span>
          </div>
        </div>
      </div>

      <AffiliatesTable 
        :affiliates="affiliate || []" 
        :client="client"
        class="mb-4"
        @delete="deleteAffiliateAction"
        @refresh="handleAffiliateCreated"
      />

      <div class="secondary-grid">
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

    </div>
  </div>
</template>
