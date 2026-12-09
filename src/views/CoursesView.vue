<script setup>
import { ref, reactive, computed } from 'vue'
import { useSchoolStore } from '@/composables/useSchoolStore'
import { getStatusBadgeClass } from '@/utils/formatters'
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

const { state, getTeacherName, saveCourse, deleteCourse } = useSchoolStore()

const searchQuery = ref('')
const statusFilter = ref('All')

const modalOpen = ref(false)
const formError = ref('')

const emptyForm = () => ({
  id: '',
  code: '',
  title: '',
  department: 'Mathematics',
  teacherId: state.teachers[0]?.id || '',
  schedule: 'Mon / Wed · 10:00',
  room: 'B-104',
  enrolled: 18,
  capacity: 28,
  semester: 'Fall 2026',
  status: 'Open'
})

const form = reactive(emptyForm())

const filteredCourses = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return state.courses.filter((course) => {
    const instructor = getTeacherName(course.teacherId).toLowerCase()
    const matchesSearch =
      !query ||
      course.code.toLowerCase().includes(query) ||
      course.title.toLowerCase().includes(query) ||
      course.department.toLowerCase().includes(query) ||
      instructor.includes(query)
    const matchesStatus = statusFilter.value === 'All' || course.status === statusFilter.value
    return matchesSearch && matchesStatus
  })
})

function capacityPercent(course) {
  if (!course.capacity) return 0
  return Math.min(100, Math.round((course.enrolled / course.capacity) * 100))
}

function openCreateModal() {
  Object.assign(form, emptyForm())
  formError.value = ''
  modalOpen.value = true
}

function openEditModal(course) {
  Object.assign(form, { ...course })
  formError.value = ''
  modalOpen.value = true
}

function handleSubmit() {
  if (!form.code.trim() || !form.title.trim()) {
    formError.value = 'Course code and title are required.'
    return
  }
  const enrolledNum = Math.max(0, Number(form.enrolled) || 0)
  const capacityNum = Math.max(1, Number(form.capacity) || 1)
  if (enrolledNum > capacityNum) {
    formError.value = 'Enrolled seats cannot exceed course capacity.'
    return
  }

  const computedStatus =
    form.status === 'Scheduled'
      ? 'Scheduled'
      : enrolledNum >= capacityNum
        ? 'Full'
        : 'Open'

  saveCourse({
    ...form,
    code: form.code.trim().toUpperCase(),
    title: form.title.trim(),
    room: form.room.trim() || 'TBA',
    schedule: form.schedule.trim() || 'TBA',
    enrolled: enrolledNum,
    capacity: capacityNum,
    status: computedStatus
  })
  modalOpen.value = false
}

function handleDelete(course) {
  if (window.confirm(`Delete course ${course.code} — ${course.title}?`)) {
    deleteCourse(course.id)
  }
}
</script>

<template>
  <div class="view-stack">
    <div class="page-header">
      <div>
        <h2>Courses & Curriculum</h2>
        <p>Manage course offerings, faculty assignments, schedules, and seat limits.</p>
      </div>
      <button type="button" class="btn btn-primary" @click="openCreateModal">
        <AppIcon name="plus" :size="16" />
        <span>Add Course</span>
      </button>
    </div>

    <div class="card">
      <div class="card-body toolbar">
        <input
          v-model="searchQuery"
          type="search"
          class="input search-input"
          placeholder="Search by course code, title, department, or instructor..."
        />
        <select v-model="statusFilter" class="select" aria-label="Filter by course status">
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="Full">Full</option>
          <option value="Scheduled">Scheduled</option>
        </select>
      </div>

      <div class="table-wrap">
        <table v-if="filteredCourses.length > 0" class="data-table">
          <thead>
            <tr>
              <th>Course</th>
              <th>Department</th>
              <th>Instructor</th>
              <th>Schedule & Room</th>
              <th>Seats</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="course in filteredCourses" :key="course.id">
              <td>
                <div class="course-title">{{ course.title }}</div>
                <div class="person-sub">{{ course.code }} · {{ course.semester }}</div>
              </td>
              <td>{{ course.department }}</td>
              <td>{{ getTeacherName(course.teacherId) }}</td>
              <td>
                <div>{{ course.schedule }}</div>
                <div class="person-sub">Room {{ course.room }}</div>
              </td>
              <td>
                <div class="seat-cell">
                  <span>{{ course.enrolled }} / {{ course.capacity }}</span>
                  <div class="seat-bar">
                    <div
                      class="seat-fill"
                      :class="{ full: course.enrolled >= course.capacity }"
                      :style="{ width: `${capacityPercent(course)}%` }"
                    />
                  </div>
                </div>
              </td>
              <td>
                <span class="badge" :class="getStatusBadgeClass(course.status)">
                  {{ course.status }}
                </span>
              </td>
              <td>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-ghost"
                    title="Edit course"
                    @click="openEditModal(course)"
                  >
                    <AppIcon name="edit" :size="16" />
                  </button>
                  <button
                    type="button"
                    class="btn btn-ghost danger-icon"
                    title="Delete course"
                    @click="handleDelete(course)"
                  >
                    <AppIcon name="trash" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-else class="empty-state">
          No courses match your current search or filter criteria.
        </div>
      </div>
    </div>

    <ModalDialog
      :open="modalOpen"
      :title="form.id ? `Edit Course (${form.code})` : 'Create New Course'"
      @close="modalOpen = false"
    >
      <form class="form-grid" @submit.prevent="handleSubmit">
        <div class="form-field">
          <label for="crs-code">Course Code</label>
          <input id="crs-code" v-model="form.code" class="input" placeholder="e.g. CS-310" />
        </div>
        <div class="form-field">
          <label for="crs-semester">Semester</label>
          <select id="crs-semester" v-model="form.semester" class="select">
            <option value="Fall 2026">Fall 2026</option>
            <option value="Spring 2027">Spring 2027</option>
          </select>
        </div>
        <div class="form-field full">
          <label for="crs-title">Course Title</label>
          <input
            id="crs-title"
            v-model="form.title"
            class="input"
            placeholder="e.g. Applied Data Science"
          />
        </div>
        <div class="form-field">
          <label for="crs-dept">Department</label>
          <select id="crs-dept" v-model="form.department" class="select">
            <option v-for="dept in DEPARTMENTS" :key="dept" :value="dept">{{ dept }}</option>
          </select>
        </div>
        <div class="form-field">
          <label for="crs-teacher">Instructor</label>
          <select id="crs-teacher" v-model="form.teacherId" class="select">
            <option v-for="teacher in state.teachers" :key="teacher.id" :value="teacher.id">
              {{ teacher.name }}
            </option>
          </select>
        </div>
        <div class="form-field">
          <label for="crs-schedule">Schedule</label>
          <input
            id="crs-schedule"
            v-model="form.schedule"
            class="input"
            placeholder="e.g. Tue / Thu · 11:00"
          />
        </div>
        <div class="form-field">
          <label for="crs-room">Room</label>
          <input id="crs-room" v-model="form.room" class="input" placeholder="e.g. Lab-104" />
        </div>
        <div class="form-field">
          <label for="crs-enrolled">Enrolled Students</label>
          <input id="crs-enrolled" v-model="form.enrolled" type="number" min="0" class="input" />
        </div>
        <div class="form-field">
          <label for="crs-capacity">Max Capacity</label>
          <input id="crs-capacity" v-model="form.capacity" type="number" min="1" class="input" />
        </div>

        <p v-if="formError" class="form-error form-field full">{{ formError }}</p>

        <div class="modal-actions form-field full">
          <button type="button" class="btn btn-secondary" @click="modalOpen = false">Cancel</button>
          <button type="submit" class="btn btn-primary">
            {{ form.id ? 'Save Changes' : 'Create Course' }}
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

.course-title {
  font-weight: 600;
  color: var(--text-primary);
}

.seat-cell {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 0.82rem;
  font-weight: 600;
}

.seat-bar {
  width: 96px;
  height: 6px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.seat-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--accent);
}

.seat-fill.full {
  background: var(--rose);
}

.row-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.danger-icon:hover {
  color: var(--rose);
  background: var(--rose-soft);
}

.modal-actions {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
}
</style>

