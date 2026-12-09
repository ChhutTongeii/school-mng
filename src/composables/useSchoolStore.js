import { reactive, computed } from 'vue'

const STORAGE_KEY = 'edupulse_school_data_v1'

const SEED_DATA = {
  students: [
    {
      id: 'STU-1001',
      name: 'Maya Lin',
      email: 'maya.lin@edupulse.edu',
      grade: 'Grade 11',
      gpa: 3.92,
      attendance: 97,
      enrolledCourses: 5,
      status: 'Active',
      enrolledDate: '2025-08-20'
    },
    {
      id: 'STU-1002',
      name: 'Liam Carter',
      email: 'liam.carter@edupulse.edu',
      grade: 'Grade 10',
      gpa: 3.45,
      attendance: 92,
      enrolledCourses: 6,
      status: 'Active',
      enrolledDate: '2025-08-21'
    },
    {
      id: 'STU-1003',
      name: 'Sofia Patel',
      email: 'sofia.patel@edupulse.edu',
      grade: 'Grade 12',
      gpa: 3.88,
      attendance: 95,
      enrolledCourses: 4,
      status: 'Active',
      enrolledDate: '2024-08-19'
    },
    {
      id: 'STU-1004',
      name: 'Noah Brooks',
      email: 'noah.brooks@edupulse.edu',
      grade: 'Grade 9',
      gpa: 3.15,
      attendance: 86,
      enrolledCourses: 6,
      status: 'On Leave',
      enrolledDate: '2026-01-12'
    },
    {
      id: 'STU-1005',
      name: 'Amara Okafor',
      email: 'amara.okafor@edupulse.edu',
      grade: 'Grade 12',
      gpa: 3.96,
      attendance: 99,
      enrolledCourses: 5,
      status: 'Active',
      enrolledDate: '2024-08-18'
    },
    {
      id: 'STU-1006',
      name: 'Ethan Morales',
      email: 'ethan.morales@edupulse.edu',
      grade: 'Grade 10',
      gpa: 3.62,
      attendance: 94,
      enrolledCourses: 5,
      status: 'Active',
      enrolledDate: '2025-08-22'
    },
    {
      id: 'STU-1007',
      name: 'Chloe Bennett',
      email: 'chloe.bennett@edupulse.edu',
      grade: 'Grade 12',
      gpa: 3.74,
      attendance: 91,
      enrolledCourses: 4,
      status: 'Graduated',
      enrolledDate: '2023-08-24'
    }
  ],
  teachers: [
    {
      id: 'TCH-201',
      name: 'Dr. Elena Rostova',
      email: 'e.rostova@edupulse.edu',
      department: 'Mathematics',
      officeHours: 'Mon & Wed, 14:00 - 16:00',
      room: 'B-204',
      yearsExperience: 11,
      status: 'Active'
    },
    {
      id: 'TCH-202',
      name: 'Marcus Vance',
      email: 'm.vance@edupulse.edu',
      department: 'Computer Science',
      officeHours: 'Tue & Thu, 13:30 - 15:30',
      room: 'Lab-102',
      yearsExperience: 7,
      status: 'Active'
    },
    {
      id: 'TCH-203',
      name: 'Dr. Hannah Kim',
      email: 'h.kim@edupulse.edu',
      department: 'Science',
      officeHours: 'Mon & Fri, 11:00 - 12:30',
      room: 'S-305',
      yearsExperience: 9,
      status: 'Active'
    },
    {
      id: 'TCH-204',
      name: 'Arthur Pendelton',
      email: 'a.pendelton@edupulse.edu',
      department: 'Literature',
      officeHours: 'Wed & Thu, 15:00 - 16:30',
      room: 'H-110',
      yearsExperience: 15,
      status: 'Active'
    },
    {
      id: 'TCH-205',
      name: 'Clara Nguyen',
      email: 'c.nguyen@edupulse.edu',
      department: 'History',
      officeHours: 'Tue, 10:00 - 12:00',
      room: 'H-214',
      yearsExperience: 6,
      status: 'On Leave'
    }
  ],
  courses: [
    {
      id: 'CRS-301',
      code: 'MATH-401',
      title: 'AP Calculus & Linear Analysis',
      department: 'Mathematics',
      teacherId: 'TCH-201',
      schedule: 'Mon / Wed / Fri · 09:00',
      room: 'B-204',
      enrolled: 26,
      capacity: 30,
      semester: 'Fall 2026',
      status: 'Open'
    },
    {
      id: 'CRS-302',
      code: 'CS-210',
      title: 'Web Engineering & Algorithms',
      department: 'Computer Science',
      teacherId: 'TCH-202',
      schedule: 'Tue / Thu · 10:30',
      room: 'Lab-102',
      enrolled: 28,
      capacity: 28,
      semester: 'Fall 2026',
      status: 'Full'
    },
    {
      id: 'CRS-303',
      code: 'SCI-305',
      title: 'Molecular Biology & Genetics',
      department: 'Science',
      teacherId: 'TCH-203',
      schedule: 'Mon / Wed · 13:00',
      room: 'S-305',
      enrolled: 21,
      capacity: 26,
      semester: 'Fall 2026',
      status: 'Open'
    },
    {
      id: 'CRS-304',
      code: 'LIT-220',
      title: 'Modern World Literature',
      department: 'Literature',
      teacherId: 'TCH-204',
      schedule: 'Tue / Thu · 14:00',
      room: 'H-110',
      enrolled: 19,
      capacity: 25,
      semester: 'Fall 2026',
      status: 'Open'
    },
    {
      id: 'CRS-305',
      code: 'HIS-115',
      title: 'Global Civic Institutions',
      department: 'History',
      teacherId: 'TCH-205',
      schedule: 'Fri · 11:00',
      room: 'H-214',
      enrolled: 14,
      capacity: 24,
      semester: 'Spring 2027',
      status: 'Scheduled'
    }
  ],
  announcements: [
    {
      id: 'ANN-1',
      title: 'Fall Midterm Exam Schedule Published',
      date: '2026-12-08',
      category: 'Academics',
      summary: 'Department heads have finalized room assignments for Grades 9–12 midterm assessments.'
    },
    {
      id: 'ANN-2',
      title: 'STEM Robotics Showcase Registrations',
      date: '2026-12-06',
      category: 'Events',
      summary: 'Student teams can register through the Computer Science lab until December 18.'
    },
    {
      id: 'ANN-3',
      title: 'Faculty Professional Development Day',
      date: '2026-12-03',
      category: 'Faculty',
      summary: 'Classes dismiss at 12:30 PM next Friday for curriculum alignment workshops.'
    }
  ]
}

function cloneSeed() {
  return JSON.parse(JSON.stringify(SEED_DATA))
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return cloneSeed()
    const parsed = JSON.parse(raw)
    if (!parsed.students || !parsed.teachers || !parsed.courses) {
      return cloneSeed()
    }
    return parsed
  } catch {
    return cloneSeed()
  }
}

const state = reactive(loadState())

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

function nextId(prefix, items) {
  const maxNum = items.reduce((max, item) => {
    const num = Number.parseInt(String(item.id).split('-')[1], 10)
    return Number.isFinite(num) && num > max ? num : max
  }, 100)
  return `${prefix}-${maxNum + 1}`
}

function upsertItem(collectionKey, prefix, payload) {
  const list = state[collectionKey]
  if (payload.id) {
    const idx = list.findIndex((item) => item.id === payload.id)
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...payload }
      persist()
      return list[idx]
    }
  }
  const created = { ...payload, id: nextId(prefix, list) }
  list.unshift(created)
  persist()
  return created
}

function removeItem(collectionKey, id) {
  const list = state[collectionKey]
  const idx = list.findIndex((item) => item.id === id)
  if (idx !== -1) {
    list.splice(idx, 1)
    persist()
  }
}

export function useSchoolStore() {
  const stats = computed(() => {
    const activeStudents = state.students.filter((s) => s.status === 'Active')
    const avgGpa =
      state.students.length > 0
        ? state.students.reduce((sum, s) => sum + Number(s.gpa || 0), 0) / state.students.length
        : 0
    const avgAttendance =
      state.students.length > 0
        ? state.students.reduce((sum, s) => sum + Number(s.attendance || 0), 0) / state.students.length
        : 0
    const totalSeats = state.courses.reduce((sum, c) => sum + Number(c.capacity || 0), 0)
    const filledSeats = state.courses.reduce((sum, c) => sum + Number(c.enrolled || 0), 0)

    return {
      totalStudents: state.students.length,
      activeStudents: activeStudents.length,
      totalTeachers: state.teachers.length,
      activeTeachers: state.teachers.filter((t) => t.status === 'Active').length,
      totalCourses: state.courses.length,
      avgGpa: avgGpa.toFixed(2),
      avgAttendance: Math.round(avgAttendance),
      seatUtilization: totalSeats > 0 ? Math.round((filledSeats / totalSeats) * 100) : 0
    }
  })

  function getTeacherName(teacherId) {
    const teacher = state.teachers.find((t) => t.id === teacherId)
    return teacher ? teacher.name : 'Unassigned'
  }

  function resetDemoData() {
    const fresh = cloneSeed()
    state.students = fresh.students
    state.teachers = fresh.teachers
    state.courses = fresh.courses
    state.announcements = fresh.announcements
    persist()
  }

  return {
    state,
    stats,
    getTeacherName,
    saveStudent: (student) => upsertItem('students', 'STU', student),
    deleteStudent: (id) => removeItem('students', id),
    saveTeacher: (teacher) => upsertItem('teachers', 'TCH', teacher),
    deleteTeacher: (id) => removeItem('teachers', id),
    saveCourse: (course) => upsertItem('courses', 'CRS', course),
    deleteCourse: (id) => removeItem('courses', id),
    resetDemoData
  }
}

