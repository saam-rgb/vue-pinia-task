<template>
    <div class="card-container">
        <slot></slot>
    </div>
</template>

<!-- <script setup>
import PatientForm from '@/pages/PatientForm.vue';
import PatientTable from '@/pages/PatientTable.vue';

</script> -->

<style scoped>
.card-container {
    position: fixed;
    left: 50%;
    transform: translatex(-50%);
    /* top: 0%; */
    width: 800px;
    height: 700px;
    /* adjust height */
    background: #fff;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    /* justify-content: center;
    align-items: center; */
    overflow: scroll;
}
</style>