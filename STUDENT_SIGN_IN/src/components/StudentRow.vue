<script setup>
import { ref } from 'vue'

// receive the student object from the parent component
const props = defineProps({
    student: Object
})

// define the events this component can send back to the parent
const emit = defineEmits(['arrived-or-left', 'delete-student'])

// track the checkbox state for whether a student is present
const isStudentPresent = ref(props.student.present)

// notify parent component when the student's presence changes
const notifyArrivedOrLeft = () => {
  emit('arrived-or-left', props.student, isStudentPresent.value)
}

// show a confirmation dialog before deleting the student
const confirmThenDeleteStudent = () => {
  if (confirm(`delete ${props.student.name}?`)) {
    emit('delete-student', props.student)
  }
}
</script>

<template>
<tr class="align-middle" :class="{ present: student.present, absent: !student.present }">
    <!-- student name -->
    <td>{{ student.name }}</td>

    <!-- student starid -->
    <td>{{ student.starID }}</td>

    <!-- presence checkbox and status text -->
    <td>
        <input 
          type="checkbox" 
          v-model="isStudentPresent" 
          @change="notifyArrivedOrLeft"
        >
        
        <span class="mx-3" v-if="student.present">here!</span>
        <span class="mx-3" v-else>not present</span>
    </td>

    <!-- delete button -->
    <td>
      <button class="btn btn-danger" @click="confirmThenDeleteStudent">
        <i class="bi bi-trash-fill"></i> delete
      </button>
    </td>
</tr>
</template>

<style scoped>
/* style applied when the student is present */
.present {
  color: gray;
  font-style: italic;
}

/* style applied when the student is absent */
.absent {
  color: black;
  font-weight: bold;
}
</style>
