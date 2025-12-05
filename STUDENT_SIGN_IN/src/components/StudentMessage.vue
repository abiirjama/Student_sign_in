<script setup>
import { useStudentStore } from '../stores/StudentStore.js'
import { storeToRefs } from 'pinia'

// get access to the student store
const studentStore = useStudentStore()

// destructure the most recent student object from the store
const { mostRecentStudent } = storeToRefs(studentStore)
</script>

<template>
<div id="welcome-or-goodbye-message" class="m-2">

    <!-- check if there is any student who recently arrived or left -->
    <div v-if="mostRecentStudent.name">

        <!-- show welcome message if the student is present -->
        <div v-if="mostRecentStudent.present" class="alert alert-success">
            Welcome, {{ mostRecentStudent.name }}
        </div>

        <!-- show goodbye message if the student is now absent -->
        <div v-else class="alert alert-info">
            Goodbye {{ mostRecentStudent.name }}, see you later.
        </div>

    </div>

</div>
</template>

<style scoped>
</style>
