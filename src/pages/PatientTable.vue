<template>
  <section class="patient-table">
    <!-- Header -->
    <div class="header">
      <h1>Patient Records</h1>
      <button class="btn btn-primary" @click="$router.push('/form')">+ Add Patient</button>
    </div>

    <!-- Table -->
    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Password</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Number</th>
            <th>Date</th>
            <th>Time</th>
            <th>Color</th>
            <th>Description</th>
            <th>File</th>
            <th>Checkbox</th>
            <th>Radio</th>
            <th>Range</th>
            <th>URL</th>
            <th>Search</th>
            <th>Tel</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(singleData, i) in store.patientDataList" :key="singleData.id || i">
            <td>{{ singleData.name.data }}</td>
            <td>{{ singleData.password }}</td>
            <td>{{ singleData.email }}</td>
            <td>{{ singleData.gender }}</td>
            <td v-highlight="50">{{ singleData.number }}</td>
            <td>{{ singleData.date }}</td>
            <td>{{ singleData.time }}</td>
            <td>{{ singleData.color }}</td>
            <td>{{ singleData.desc }}</td>
            <td>{{ singleData.file.name }}</td>
            <td>{{ singleData.checkbox }}</td>
            <td>{{ singleData.radio }}</td>
            <td>{{ singleData.range }}</td>
            <td>{{ singleData.url }}</td>
            <td>{{ singleData.search }}</td>
            <td>{{ singleData.tel }}</td>
            <td>
              <div class="actions">
                <button class="btn btn-sm btn-edit" @click="editPatientData(singleData.id)">Edit</button>
                <button class="btn btn-sm btn-danger" @click="isDelete=true">Delete</button>
              </div>
            </td>
            <Teleport v-if="isDelete" to="body">
              <Modal :on-delete="() => store.deletePatientList(singleData.id)" :on-cancel="() => isDelete = false"
                :p-name="singleData.name.data">
                <template #default="slotProps">{{ slotProps.text }} {{ singleData.name.data }} ?</template>
              </Modal>
            </Teleport>
          </tr>
          <tr v-if="!store.patientDataList.length">
            <td colspan="17" class="empty">No records found</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>




</template>


<script setup>
import { usePatientStore } from '@/stores';
import Modal from '@/components/Modal.vue';
import { useRouter } from 'vue-router';
import { ref, Teleport } from 'vue';

const router = useRouter()
const store=usePatientStore()
const isDelete=ref(false)

const editPatientData = (id) => {
  router.push({ name: "editForm", params: { id } })
}

const deletePatientData= ()=>{

}

</script>

<style scoped>
/* Layout */
.patient-table {
  padding: 1rem;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.header h1 {
  font-size: 1.5rem;
  font-weight: 600;
}

/* Table */
.table-container {
  overflow-x: auto;
  border-radius: 8px;
  box-shadow: var(--shadow);
}

table {
  width: 100%;
  border-collapse: collapse;
  background-color: var(--color-bg-secondary);
}

thead {
  background-color: var(--table-header-bg);
  color: var(--table-header-text);
}

th, td {
  padding: 12px 14px;
  text-align: left;
  font-size: 14px;
  border-bottom: 1px solid var(--color-border);
}

th {
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

tbody tr:nth-child(even) {
  background-color: var(--table-row-alt);
}

tbody tr:hover {
  background-color: var(--table-row-hover);
  transition: background-color 0.2s ease-in-out;
}

.empty {
  text-align: center;
  padding: 1rem;
  color: var(--color-muted);
}

/* Buttons */
.btn {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: background-color 0.2s ease;
}

.btn-primary {
  background-color: var(--btn-primary-bg);
  color: var(--btn-primary-text);
}

.btn-primary:hover {
  background-color: var(--btn-primary-hover);
}

.btn-sm {
  padding: 4px 10px;
  font-size: 12px;
}

.btn-edit {
  background-color: var(--btn-edit-bg, #3b82f6);
  color: white;
  margin-right: 6px;
}

.btn-edit:hover {
  background-color: #2563eb;
}

.btn-danger {
  background-color: var(--btn-danger-bg, #ef4444);
  color: white;
}

.btn-danger:hover {
  background-color: #dc2626;
}

.actions {
  display: flex;
  gap: 0.5rem;
}
</style>