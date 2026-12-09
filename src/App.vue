<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import SidebarNav from '@/components/SidebarNav.vue'
import AppIcon from '@/components/AppIcon.vue'

const route = useRoute()
const mobileMenuOpen = ref(false)

const pageTitle = computed(() => route.meta?.title || 'Dashboard')
const pageSubtitle = computed(() => route.meta?.subtitle || '')
</script>

<template>
  <div class="app-shell">
    <SidebarNav :is-open="mobileMenuOpen" @close="mobileMenuOpen = false" />

    <div class="main-area">
      <header class="topbar">
        <div class="topbar-left">
          <button
            type="button"
            class="menu-btn"
            aria-label="Open navigation menu"
            @click="mobileMenuOpen = true"
          >
            <AppIcon name="menu" :size="20" />
          </button>
          <div>
            <h1 class="topbar-title">{{ pageTitle }}</h1>
            <div v-if="pageSubtitle" class="topbar-subtitle">{{ pageSubtitle }}</div>
          </div>
        </div>
      </header>

      <main class="page-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

