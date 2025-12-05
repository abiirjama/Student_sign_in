import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useStudentStore = defineStore('students', () => {

    // reactive list of students stored in the app
    const studentList = ref([
        { name: 'A. Student', starID: 'aa1234aa', present: false },
        { name: 'B. Student', starID: 'bb1234bb', present: false }
    ])

    // holds the most recently updated student
    const mostRecentStudent = ref({})

    // adds a new student to the list and tracks them as the most recent
    function addNewStudent(student) {
        studentList.value.push(student)
        mostRecentStudent.value = student
    }

    // removes a student from the list
    function deleteStudent(studentToDelete) {
        studentList.value = studentList.value.filter(student => student !== studentToDelete)
    }

    // marks a student as the most recently updated (arrival/left)
    function arrivedOrLeft(student) {
        mostRecentStudent.value = student
    }

    // computed: total number of students
    const studentCount = computed(() =>
        studentList.value.length
    )

    // computed: list sorted alphabetically by name
    const sortedStudent = computed(() => {
        return studentList.value.toSorted((s1, s2) =>
            s1.name.localeCompare(s2.name)
        )
    })

    return {
        studentList,
        mostRecentStudent,

        // functions
        addNewStudent,
        deleteStudent,
        arrivedOrLeft,

        // computed properties
        studentCount,
        sortedStudent
    }
})
