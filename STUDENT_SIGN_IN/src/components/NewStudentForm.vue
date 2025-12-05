<script setup>
import { ref } from 'vue'
import { useStudentStore } from '../stores/StudentStore.js'

// get access to the student store
const studentStore = useStudentStore()

// reactive values for form input fields
const newStudentName = ref('')
const newStarID = ref('')
const formErrors = ref([])

// function to validate and add a new student
const addStudent = () => {
    // clear previous errors
    formErrors.value = []

    // check if the student name is empty
    if (!newStudentName.value)
        formErrors.value.push('student name must be entered')

    // check if the starid is empty
    if (!newStarID.value)
        formErrors.value.push('starid must be entered')

    // only add the student if there are no validation errors
    if (formErrors.value.length === 0) {

        // create a new student object
        const student = {
            name: newStudentName.value,
            starID: newStarID.value,
            present: false  // default present value
        }

        // save the new student to the store
        studentStore.addNewStudent(student)

        // clear the input fields after adding
        newStudentName.value = ''
        newStarID.value = ''
    }
}
</script>

<template>
<div class="card m-2 p-2">
    <h4>add new student</h4>

    <!-- display validation errors, if any -->
    <ul v-if="formErrors.length" class="alert alert-danger">
      <li v-for="err in formErrors">{{ err }}</li>
    </ul>

    <!-- student name input -->
    <input 
      v-model="newStudentName" 
      class="form-control my-2" 
      placeholder="student name" 
    />

    <!-- starid input -->
    <input 
      v-model="newStarID" 
      class="form-control my-2" 
      placeholder="starid" 
    />

    <!-- submit button to add student -->
    <button class="btn btn-primary" @click="addStudent">add student</button>
</div>
</template>
