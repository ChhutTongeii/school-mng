<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSchoolStore } from '@/composables/useSchoolStore'
import AppIcon from './AppIcon.vue'

defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const route = useRoute()
const { stats, resetDemoData } = useSchoolStore()

const navItems = computed(() => [
  { to: '/', label: 'Dashboard', icon: 'dashboard', badge: null },
  { to: '/students', label: 'Students', icon: 'students', badge: stats.value.totalStudents },
  { to: '/teachers', label: 'Teachers', icon: 'teachers', badge: stats.value.totalTeachers },
  { to: '/courses', label: 'Courses', icon: 'courses', badge: stats.value.totalCourses }
])

function handleReset() {
  if (window.confirm('Reset all students, teachers, and courses back to demo defaults?')) {
    resetDemoData()
    emit('close')
  }
}
</script>

<template>
  <div v-if="isOpen" class="sidebar-backdrop" @click="emit('close')" />
  <aside class="sidebar" :class="{ open: isOpen }">
    <div class="sidebar-brand">
      <div class="brand-mark">
        <AppIcon name="teachers" :size="20" />
      </div>
      <div>
        <div class="brand-name">EduPulse</div>
        <div class="brand-tag">School Admin</div>
      </div>
    </div>

    <nav class="sidebar-nav" aria-label="Primary Navigation">
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="nav-link"
        :class="{ active: route.path === item.to }"
        @click="emit('close')"
      >
        <span class="nav-link-left">
          <AppIcon :name="item.icon" :size="18" />
          <span>{{ item.label }}</span>
        </span>
        <span v-if="item.badge !== null" class="nav-count">{{ item.badge }}</span>
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <div class="term-pill">
        <span class="term-dot" />
        <span>Term: Fall 2026</span>
      </div>
      <button type="button" class="reset-btn" @click="handleReset">
        <AppIcon name="refresh" :size="15" />
        <span>Reset Demo Data</span>
      </button>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 256px;
  flex-shrink: 0;
  background: var(--bg-sidebar);
  color: var(--text-on-dark);
  display: flex;
  flex-direction: column;
  padding: 22px 16px;
  position: sticky;
  top: 0;
  height: 100vh;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 8px 22px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.16);
}

.brand-mark {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: linear-gradient(135deg, #4f46e5, #6366f1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
}

.brand-name {
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.brand-tag {
  font-size: 0.75rem;
  color: #94a3b8;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 20px;
  flex: 1;
}

.nav-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 12px;
  border-radius: 10px;
  color: #cbd5e1;
  font-size: 0.9rem;
  font-weight: 500;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.nav-link:hover {
  background: var(--bg-sidebar-hover);
  color: #ffffff;
}

.nav-link.active {
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
}

.nav-link-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-count {
  font-size: 0.75rem;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  color: #f8fafc;
}

.sidebar-footer {
  border-top: 1px solid rgba(148, 163, 184, 0.16);
  padding-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.term-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #cbd5e1;
  padding: 6px 10px;
}

.term-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
}

.reset-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid rgba(148, 163, 184, 0.22);
  background: transparent;
  color: #cbd5e1;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.reset-btn:hover {
  background: var(--bg-sidebar-hover);
  color: #ffffff;
}

.sidebar-backdrop {
  display: none;
}

@media (max-width: 900px) {
  .sidebar {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 40;
    transform: translateX(-100%);
    transition: transform 0.2s ease;
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .sidebar-backdrop {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.45);
    z-index: 35;
  }
}
</style>

