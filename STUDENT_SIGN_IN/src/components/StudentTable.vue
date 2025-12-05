<script setup>
import { useStudentStore } from '../stores/StudentStore.js'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import StudentRow from './StudentRow.vue'

// get access to the student store
const studentStore = useStudentStore()

// get reactive store data: sorted list + student count
const { sortedStudent, studentCount } = storeToRefs(studentStore)

// function to delete a student by passing it to the store method
const deleteStudent = (student) => {
  studentStore.deleteStudent(student)
}

// function to handle when a student arrives or leaves
// updates the student's present status and notifies the store
const arrivedOrLeft = (student, isStudentPresent) => {
  student.present = isStudentPresent
  studentStore.arrivedOrLeft(student)
}

// computed message for displaying student count in sentence form
const pluralStudentMessage = computed(() => {
  return studentCount.value === 1
    ? 'there is 1 student in class'
    : `there are ${studentCount.value} students in class`
})
</script>

<template>
<div id="student-list-table" class="card m-2 p-2">

    <!-- title of the table section -->
    <h4 class="card-title">student list</h4>

    <!-- display total number of students -->
    <h5 class="card-subtitle text-muted">{{ pluralStudentMessage }}</h5>

    <div id="student-table">
        <table class="table">

            <!-- table header labels -->
            <thead>
              <tr class="align-middle"> 
                <th>name</th>
                <th>starid</th>
                <th>present?</th>
                <th>delete?</th>
              </tr>
            </thead>

            <tbody>
              <!-- loop through sorted students and create one row per student -->
               <StudentRow
                 v-for="student in sortedStudent"
                 :key="student.starID"
                 :student="student"
                 @arrived-or-left="arrivedOrLeft"
                 @delete-student="deleteStudent"
               />
            </tbody>

        </table>
    </div>

</div>
</template>

<style scoped>
/* set max height so the table becomes scrollable */
#student-table {
    max-height: 400px;
    overflow: scroll;
}

/* equal width for table columns */
th, tr {
    width: 25%;
}

/* styling for present and absent states */
.present {
    color: gray;
    font-style: italic;
}

.absent {
    color: black;
    font-weight: bold;
}
</style>
