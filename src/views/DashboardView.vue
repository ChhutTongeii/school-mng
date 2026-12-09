<script setup>
import { computed } from 'vue'
import { useSchoolStore } from '@/composables/useSchoolStore'
import { getInitials, getAvatarColor, getStatusBadgeClass } from '@/utils/formatters'
import StatCard from '@/components/StatCard.vue'
import AppIcon from '@/components/AppIcon.vue'

const { state, stats, getTeacherName } = useSchoolStore()

const recentStudents = computed(() => state.students.slice(0, 5))

const gradeBreakdown = computed(() => {
  const grades = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12']
  const total = state.students.length || 1
  return grades.map((grade) => {
    const count = state.students.filter((s) => s.grade === grade).length
    return {
      grade,
      count,
      percent: Math.round((count / total) * 100)
    }
  })
})
</script>

<template>
  <div class="dashboard-stack">
    <section class="stats-grid">
      <StatCard
        label="Total Students"
        :value="stats.totalStudents"
        :hint="`${stats.activeStudents} currently active`"
        icon="students"
        tone="indigo"
      />
      <StatCard
        label="Faculty Members"
        :value="stats.totalTeachers"
        :hint="`${stats.activeTeachers} teaching this term`"
        icon="teachers"
        tone="emerald"
      />
      <StatCard
        label="Courses Offered"
        :value="stats.totalCourses"
        :hint="`${stats.seatUtilization}% overall seat utilization`"
        icon="courses"
        tone="sky"
      />
      <StatCard
        label="Average GPA"
        :value="stats.avgGpa"
        :hint="`${stats.avgAttendance}% campus attendance`"
        icon="award"
        tone="amber"
      />
    </section>

    <section class="dashboard-grid">
      <div class="card">
        <div class="card-header">
          <h3>Recent Student Enrollments</h3>
          <router-link to="/students" class="btn btn-ghost">View All</router-link>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Grade</th>
                <th>GPA</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="student in recentStudents" :key="student.id">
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
                      <div class="person-sub">{{ student.id }}</div>
                    </div>
                  </div>
                </td>
                <td>{{ student.grade }}</td>
                <td>{{ Number(student.gpa).toFixed(2) }}</td>
                <td>
                  <span class="badge" :class="getStatusBadgeClass(student.status)">
                    {{ student.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="side-column">
        <div class="card">
          <div class="card-header">
            <h3>Enrollment by Grade</h3>
          </div>
          <div class="card-body grade-list">
            <div v-for="item in gradeBreakdown" :key="item.grade" class="grade-row">
              <div class="grade-meta">
                <span>{{ item.grade }}</span>
                <span class="grade-count">{{ item.count }} students ({{ item.percent }}%)</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" :style="{ width: `${item.percent}%` }" />
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>Campus Announcements</h3>
            <AppIcon name="calendar" :size="17" />
          </div>
          <div class="card-body announcement-list">
            <article v-for="item in state.announcements" :key="item.id" class="announcement-item">
              <div class="announcement-top">
                <span class="badge badge-info">{{ item.category }}</span>
                <span class="announcement-date">{{ item.date }}</span>
              </div>
              <h4>{{ item.title }}</h4>
              <p>{{ item.summary }}</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="card">
      <div class="card-header">
        <h3>Course Capacity Snapshot</h3>
        <router-link to="/courses" class="btn btn-ghost">Manage Courses</router-link>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Course Title</th>
              <th>Instructor</th>
              <th>Schedule</th>
              <th>Enrollment</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="course in state.courses" :key="course.id">
              <td><strong>{{ course.code }}</strong></td>
              <td>{{ course.title }}</td>
              <td>{{ getTeacherName(course.teacherId) }}</td>
              <td>{{ course.schedule }}</td>
              <td>
                <div class="cap-cell">
                  <span>{{ course.enrolled }} / {{ course.capacity }}</span>
                  <div class="progress-track small">
                    <div
                      class="progress-fill"
                      :style="{
                        width: `${Math.min(100, Math.round((course.enrolled / course.capacity) * 100))}%`
                      }"
                    />
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<style scoped>
.dashboard-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}

.side-column {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.grade-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.grade-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.grade-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  font-weight: 600;
}

.grade-count {
  color: var(--text-muted);
  font-weight: 500;
}

.progress-track {
  height: 8px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.progress-track.small {
  width: 96px;
  height: 6px;
}

.progress-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--accent);
}

.cap-cell {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.82rem;
  font-weight: 600;
}

.announcement-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.announcement-item {
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-subtle);
}

.announcement-item:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.announcement-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.announcement-date {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.announcement-item h4 {
  margin: 0 0 4px;
  font-size: 0.92rem;
}

.announcement-item p {
  margin: 0;
  font-size: 0.82rem;
  color: var(--text-secondary);
  line-height: 1.45;
}

@media (max-width: 1120px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>

