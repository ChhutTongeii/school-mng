<script setup>
import { ref, reactive, computed } from 'vue'
import { useSchoolStore } from '@/composables/useSchoolStore'
import { getInitials, getAvatarColor, getStatusBadgeClass } from '@/utils/formatters'
import AppIcon from '@/components/AppIcon.vue'
import ModalDialog from '@/components/ModalDialog.vue'

const DEPARTMENTS = [
  'Mathematics',
  'Science',
  'Computer Science',
  'Literature',
  'History',
  'Arts'
]

const { state, saveTeacher, deleteTeacher } = useSchoolStore()

const searchQuery = ref('')
const departmentFilter = ref('All')

const modalOpen = ref(false)
const formError = ref('')

const emptyForm = () => ({
  id: '',
  name: '',
  email: '',
  department: 'Mathematics',
  officeHours: 'Mon & Wed, 14:00 - 15:30',
  room: 'A-101',
  yearsExperience: 5,
  status: 'Active'
})

const form = reactive(emptyForm())

const filteredTeachers = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return state.teachers.filter((teacher) => {
    const matchesSearch =
      !query ||
      teacher.name.toLowerCase().includes(query) ||
      teacher.email.toLowerCase().includes(query) ||
      teacher.department.toLowerCase().includes(query)
    const matchesDept =
      departmentFilter.value === 'All' || teacher.department === departmentFilter.value
    return matchesSearch && matchesDept
  })
})

function countAssignedCourses(teacherId) {
  return state.courses.filter((course) => course.teacherId === teacherId).length
}

function openCreateModal() {
  Object.assign(form, emptyForm())
  formError.value = ''
  modalOpen.value = true
}

function openEditModal(teacher) {
  Object.assign(form, { ...teacher })
  formError.value = ''
  modalOpen.value = true
}

function handleSubmit() {
  if (!form.name.trim() || !form.email.trim()) {
    formError.value = 'Faculty name and email are required.'
    return
  }

  saveTeacher({
    ...form,
    name: form.name.trim(),
    email: form.email.trim(),
    room: form.room.trim() || 'TBA',
    officeHours: form.officeHours.trim() || 'By appointment',
    yearsExperience: Math.max(0, Number(form.yearsExperience) || 0)
  })
  modalOpen.value = false
}

function handleDelete(teacher) {
  if (window.confirm(`Remove ${teacher.name} from the faculty directory?`)) {
    deleteTeacher(teacher.id)
  }
}
</script>

<template>
  <div class="view-stack">
    <div class="page-header">
      <div>
        <h2>Faculty Directory</h2>
        <p>Manage teachers, department assignments, rooms, and office hours.</p>
      </div>
      <button type="button" class="btn btn-primary" @click="openCreateModal">
        <AppIcon name="plus" :size="16" />
        <span>Add Teacher</span>
      </button>
    </div>

    <div class="card card-body toolbar">
      <input
        v-model="searchQuery"
        type="search"
        class="input search-input"
        placeholder="Search by teacher name, email, or department..."
      />
      <select v-model="departmentFilter" class="select" aria-label="Filter by department">
        <option value="All">All Departments</option>
        <option v-for="dept in DEPARTMENTS" :key="dept" :value="dept">{{ dept }}</option>
      </select>
    </div>

    <div v-if="filteredTeachers.length > 0" class="teacher-grid">
      <article v-for="teacher in filteredTeachers" :key="teacher.id" class="card teacher-card">
        <div class="teacher-top">
          <div class="person-cell">
            <span
              class="avatar avatar-lg"
              :style="{ backgroundColor: getAvatarColor(teacher.name) }"
            >
              {{ getInitials(teacher.name) }}
            </span>
            <div>
              <h3 class="teacher-name">{{ teacher.name }}</h3>
              <div class="person-sub">{{ teacher.department }} · {{ teacher.id }}</div>
            </div>
          </div>
          <span class="badge" :class="getStatusBadgeClass(teacher.status)">
            {{ teacher.status }}
          </span>
        </div>

        <dl class="teacher-meta">
          <div>
            <dt>Email</dt>
            <dd>{{ teacher.email }}</dd>
          </div>
          <div>
            <dt>Office / Room</dt>
            <dd>{{ teacher.room }}</dd>
          </div>
          <div>
            <dt>Office Hours</dt>
            <dd>{{ teacher.officeHours }}</dd>
          </div>
          <div>
            <dt>Load & Experience</dt>
            <dd>
              {{ countAssignedCourses(teacher.id) }} courses · {{ teacher.yearsExperience }} yrs
            </dd>
          </div>
        </dl>

        <div class="teacher-actions">
          <button type="button" class="btn btn-secondary" @click="openEditModal(teacher)">
            <AppIcon name="edit" :size="15" />
            <span>Edit</span>
          </button>
          <button type="button" class="btn btn-danger" @click="handleDelete(teacher)">
            <AppIcon name="trash" :size="15" />
            <span>Remove</span>
          </button>
        </div>
      </article>
    </div>

    <div v-else class="card empty-state">
      No faculty members match your current search or department filter.
    </div>

    <ModalDialog
      :open="modalOpen"
      :title="form.id ? `Edit Teacher (${form.id})` : 'Add Faculty Member'"
      @close="modalOpen = false"
    >
      <form class="form-grid" @submit.prevent="handleSubmit">
        <div class="form-field full">
          <label for="tch-name">Full Name</label>
          <input id="tch-name" v-model="form.name" class="input" placeholder="e.g. Dr. Priya Rao" />
        </div>
        <div class="form-field full">
          <label for="tch-email">Email Address</label>
          <input
            id="tch-email"
            v-model="form.email"
            type="email"
            class="input"
            placeholder="e.g. p.rao@edupulse.edu"
          />
        </div>
        <div class="form-field">
          <label for="tch-dept">Department</label>
          <select id="tch-dept" v-model="form.department" class="select">
            <option v-for="dept in DEPARTMENTS" :key="dept" :value="dept">{{ dept }}</option>
          </select>
        </div>
        <div class="form-field">
          <label for="tch-status">Status</label>
          <select id="tch-status" v-model="form.status" class="select">
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
          </select>
        </div>
        <div class="form-field">
          <label for="tch-room">Room</label>
          <input id="tch-room" v-model="form.room" class="input" placeholder="e.g. B-208" />
        </div>
        <div class="form-field">
          <label for="tch-exp">Years Experience</label>
          <input id="tch-exp" v-model="form.yearsExperience" type="number" min="0" class="input" />
        </div>
        <div class="form-field full">
          <label for="tch-hours">Office Hours</label>
          <input
            id="tch-hours"
            v-model="form.officeHours"
            class="input"
            placeholder="e.g. Tue & Thu, 13:00 - 15:00"
          />
        </div>

        <p v-if="formError" class="form-error form-field full">{{ formError }}</p>

        <div class="modal-actions form-field full">
          <button type="button" class="btn btn-secondary" @click="modalOpen = false">Cancel</button>
          <button type="submit" class="btn btn-primary">
            {{ form.id ? 'Save Changes' : 'Add Teacher' }}
          </button>
        </div>
      </form>
    </ModalDialog>
  </div>
</template>

<style scoped>
.view-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.teacher-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.teacher-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.teacher-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.avatar-lg {
  width: 44px;
  height: 44px;
  font-size: 0.9rem;
}

.teacher-name {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
}

.teacher-meta {
  margin: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  padding: 14px 0;
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.teacher-meta div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 0.84rem;
}

.teacher-meta dt {
  color: var(--text-muted);
}

.teacher-meta dd {
  margin: 0;
  font-weight: 600;
  color: var(--text-primary);
  text-align: right;
}

.teacher-actions {
  display: flex;
  gap: 10px;
}

.teacher-actions .btn {
  flex: 1;
}

.modal-actions {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
}

@media (max-width: 1120px) {
  .teacher-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .teacher-grid {
    grid-template-columns: 1fr;
  }
}
</style>

