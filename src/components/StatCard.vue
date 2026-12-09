<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  label: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  hint: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: 'dashboard'
  },
  tone: {
    type: String,
    default: 'indigo'
  }
})
</script>

<template>
  <div class="card stat-card">
    <div class="stat-top">
      <span class="stat-label">{{ label }}</span>
      <span class="stat-icon" :class="`tone-${tone}`">
        <AppIcon :name="icon" :size="18" />
      </span>
    </div>
    <div class="stat-value">{{ value }}</div>
    <div v-if="hint" class="stat-hint">{{ hint }}</div>
  </div>
</template>

<style scoped>
.stat-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.stat-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.stat-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.tone-indigo {
  background: var(--accent-soft);
  color: var(--accent);
}

.tone-emerald {
  background: var(--emerald-soft);
  color: var(--emerald);
}

.tone-amber {
  background: var(--amber-soft);
  color: var(--amber);
}

.tone-sky {
  background: #e0f2fe;
  color: #0284c7;
}

.stat-value {
  font-size: 1.85rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.stat-hint {
  font-size: 0.8rem;
  color: var(--text-muted);
}
</style>

