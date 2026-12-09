import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '@/views/DashboardView.vue'
import StudentsView from '@/views/StudentsView.vue'
import TeachersView from '@/views/TeachersView.vue'
import CoursesView from '@/views/CoursesView.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardView,
    meta: { title: 'Dashboard', subtitle: 'Campus overview & academic metrics' }
  },
  {
    path: '/students',
    name: 'students',
    component: StudentsView,
    meta: { title: 'Students', subtitle: 'Manage student profiles, grades & enrollment' }
  },
  {
    path: '/teachers',
    name: 'teachers',
    component: TeachersView,
    meta: { title: 'Teachers', subtitle: 'Faculty directory, departments & office hours' }
  },
  {
    path: '/courses',
    name: 'courses',
    component: CoursesView,
    meta: { title: 'Courses', subtitle: 'Course catalog, schedules & seat capacity' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.afterEach((to) => {
  const pageTitle = to.meta?.title ? `${to.meta.title} · EduPulse` : 'EduPulse — School Management'
  document.title = pageTitle
})

export default router

