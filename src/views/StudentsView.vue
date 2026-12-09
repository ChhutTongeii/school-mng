<script setup>
import { ref, reactive, computed } from 'vue'
import { useSchoolStore } from '@/composables/useSchoolStore'
import { getInitials, getAvatarColor, getStatusBadgeClass } from '@/utils/formatters'
import AppIcon from '@/components/AppIcon.vue'
import ModalDialog from '@/components/ModalDialog.vue'

const { state, saveStudent, deleteStudent } = useSchoolStore()

const searchQuery = ref('')
const gradeFilter = ref('All')
const statusFilter = ref('All')

const modalOpen = ref(false)
const formError = ref('')

const emptyForm = () => ({
  id: '',
  name: '',
  email: '',
  grade: 'Grade 10',
  gpa: 3.5,
  attendance: 95,
  enrolledCourses: 5,
  status: 'Active',
  enrolledDate: new Date().toISOString().slice(0, 10)
})

const form = reactive(emptyForm())

const filteredStudents = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return state.students.filter((student) => {
    const matchesSearch =
      !query ||
      student.name.toLowerCase().includes(query) ||
      student.id.toLowerCase().includes(query) ||
      student.email.toLowerCase().includes(query)
    const matchesGrade = gradeFilter.value === 'All' || student.grade === gradeFilter.value
    const matchesStatus = statusFilter.value === 'All' || student.status === statusFilter.value
    return matchesSearch && matchesGrade && matchesStatus
  })
})

function openCreateModal() {
  Object.assign(form, emptyForm())
  formError.value = ''
  modalOpen.value = true
}

function openEditModal(student) {
  Object.assign(form, { ...student })
  formError.value = ''
  modalOpen.value = true
}

function handleSubmit() {
  if (!form.name.trim() || !form.email.trim()) {
    formError.value = 'Student name and email are required.'
    return
  }
  const gpaNum = Number(form.gpa)
  const attNum = Number(form.attendance)
  if (Number.isNaN(gpaNum) || gpaNum < 0 || gpaNum > 4) {
    formError.value = 'GPA must be between 0.00 and 4.00.'
    return
  }
  if (Number.isNaN(attNum) || attNum < 0 || attNum > 100) {
    formError.value = 'Attendance must be between 0 and 100%.'
    return
  }

  saveStudent({
    ...form,
    name: form.name.trim(),
    email: form.email.trim(),
    gpa: Number(gpaNum.toFixed(2)),
    attendance: Math.round(attNum),
    enrolledCourses: Number(form.enrolledCourses) || 1
  })
  modalOpen.value = false
}

function handleDelete(student) {
  if (window.confirm(`Remove ${student.name} (${student.id}) from student records?`)) {
    deleteStudent(student.id)
  }
}
</script>

<template>
  <div class="view-stack">
    <div class="page-header">
      <div>
        <h2>Student Directory</h2>
        <p>Track student enrollment, academic standing, and attendance rates.</p>
      </div>
      <button type="button" class="btn btn-primary" @click="openCreateModal">
        <AppIcon name="plus" :size="16" />
        <span>Add Student</span>
      </button>
    </div>

    <div class="card">
      <div class="card-body toolbar">
        <input
          v-model="searchQuery"
          type="search"
          class="input search-input"
          placeholder="Search by name, student ID, or email..."
        />
        <select v-model="gradeFilter" class="select" aria-label="Filter by grade">
          <option value="All">All Grades</option>
          <option value="Grade 9">Grade 9</option>
          <option value="Grade 10">Grade 10</option>
          <option value="Grade 11">Grade 11</option>
          <option value="Grade 12">Grade 12</option>
        </select>
        <select v-model="statusFilter" class="select" aria-label="Filter by status">
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="On Leave">On Leave</option>
          <option value="Graduated">Graduated</option>
        </select>
      </div>

      <div class="table-wrap">
        <table v-if="filteredStudents.length > 0" class="data-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Grade</th>
              <th>Courses</th>
              <th>GPA</th>
              <th>Attendance</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="student in filteredStudents" :key="student.id">
              <td>
                <div class="person-cell">
                  <span
                    class="avatar"
                    :style="{ backgroundColor: getAvatarColor(student.name) }"
                  >
                    {{ getInitials(student.name) }}
                  </span>
                  <div>
                    <div class="person-name">{{ student.name }}</div>
                    <div class="person-sub">{{ student.id }} · {{ student.email }}</div>
                  </div>
                </div>
              </td>
              <td>{{ student.grade }}</td>
              <td>{{ student.enrolledCourses }}</td>
              <td><strong>{{ Number(student.gpa).toFixed(2) }}</strong></td>
              <td>{{ student.attendance }}%</td>
              <td>
                <span class="badge" :class="getStatusBadgeClass(student.status)">
                  {{ student.status }}
                </span>
              </td>
              <td>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-ghost"
                    title="Edit student"
                    @click="openEditModal(student)"
                  >
                    <AppIcon name="edit" :size="16" />
                  </button>
                  <button
                    type="button"
                    class="btn btn-ghost danger-icon"
                    title="Delete student"
                    @click="handleDelete(student)"
                  >
                    <AppIcon name="trash" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-else class="empty-state">
          No students match your current search or filter criteria.
        </div>
      </div>
    </div>

    <ModalDialog
      :open="modalOpen"
      :title="form.id ? `Edit Student (${form.id})` : 'Add New Student'"
      @close="modalOpen = false"
    >
      <form class="form-grid" @submit.prevent="handleSubmit">
        <div class="form-field full">
          <label for="stu-name">Full Name</label>
          <input id="stu-name" v-model="form.name" class="input" placeholder="e.g. Jordan Rivera" />
        </div>
        <div class="form-field full">
          <label for="stu-email">Email Address</label>
          <input
            id="stu-email"
            v-model="form.email"
            type="email"
            class="input"
            placeholder="e.g. jordan.rivera@edupulse.edu"
          />
        </div>
        <div class="form-field">
          <label for="stu-grade">Grade Level</label>
          <select id="stu-grade" v-model="form.grade" class="select">
            <option value="Grade 9">Grade 9</option>
            <option value="Grade 10">Grade 10</option>
            <option value="Grade 11">Grade 11</option>
            <option value="Grade 12">Grade 12</option>
          </select>
        </div>
        <div class="form-field">
          <label for="stu-status">Status</label>
          <select id="stu-status" v-model="form.status" class="select">
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Graduated">Graduated</option>
          </select>
        </div>
        <div class="form-field">
          <label for="stu-gpa">GPA (0.00 – 4.00)</label>
          <input
            id="stu-gpa"
            v-model="form.gpa"
            type="number"
            step="0.01"
            min="0"
            max="4"
            class="input"
          />
        </div>
        <div class="form-field">
          <label for="stu-att">Attendance (%)</label>
          <input
            id="stu-att"
            v-model="form.attendance"
            type="number"
            min="0"
            max="100"
            class="input"
          />
        </div>
        <div class="form-field">
          <label for="stu-courses">Enrolled Courses</label>
          <input
            id="stu-courses"
            v-model="form.enrolledCourses"
            type="number"
            min="1"
            max="10"
            class="input"
          />
        </div>
        <div class="form-field">
          <label for="stu-date">Enrollment Date</label>
          <input id="stu-date" v-model="form.enrolledDate" type="date" class="input" />
        </div>

        <p v-if="formError" class="form-error form-field full">{{ formError }}</p>

        <div class="modal-actions form-field full">
          <button type="button" class="btn btn-secondary" @click="modalOpen = false">Cancel</button>
          <button type="submit" class="btn btn-primary">
            {{ form.id ? 'Save Changes' : 'Create Student' }}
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

