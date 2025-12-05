<script setup>
import { useStudentStore } from './stores/StudentStore.js'

// import all child components used in this page
import NewStudentForm from './components/NewStudentForm.vue'
import StudentTable from './components/StudentTable.vue'
import StudentMessage from './components/StudentMessage.vue'

// get access to the student store
const studentStore = useStudentStore()
</script>

<template>
  <!-- the form to add new students appears first -->
  <NewStudentForm />

  <!-- shows welcome / goodbye messages for the most recent student -->
  <StudentMessage />

  <!-- displays the full student list as a table -->
  <StudentTable />
</template>

<style scoped>
</style>
