import { defineStore } from "pinia";
import { ref } from "vue";

export const usePatientStore = defineStore('patientData', () => {
    const patientDataList = ref([])

    const addPatientList = (data) => {
        patientDataList.value.push({ id: Math.round(performance.now()), ...data })
        console.log(patientDataList)
    }

    const findPatientId = (data) => {
        return patientDataList.value.find(pid => pid.id === data)
    }
    const updatePatientList = (id, newData) => {
        const idx = patientDataList.value.findIndex(p => p.id === id)
        if (idx !== -1) {
            patientDataList.value[idx] = { ...patientDataList.value[idx], ...newData }
        }
    }

    const deletePatientList = (data) => {
        patientDataList.value = patientDataList.value.filter((pData) => pData.id !== data)
    }

    return { patientDataList, addPatientList, updatePatientList, deletePatientList, findPatientId }
})