<template>
    <div class="dashboard">
        <!-- Page Header -->
        <header class="dashboard-header">
            <h1>Welcome Back, Doctor 👋</h1>
            <div class="button-wrapper">
                <button v-for="(_, pTab) in patientTabs" :key="pTab" @click="currentTab = pTab">{{ pTab }}</button>
                <!-- <button>Registered patient</button> -->
            </div>
            <!-- <p>Here’s your quick overview today</p> -->

        </header>
        <TelePort to=".dashboard-header">
            <ComponentModal v-if="currentTab" @click.self="currentTab = null">
                <KeepAlive>
                    <component :is="patientTabs[currentTab]"></component>
                </KeepAlive>
            </ComponentModal>
        </TelePort>

        <!-- Stats Section -->
        <section class="stats-grid">
            <div class="card stat-card">
                <h2>120</h2>
                <p>Patients</p>
            </div>
            <div class="card stat-card">
                <h2>15</h2>
                <p>Appointments Today</p>
            </div>
            <div class="card stat-card">
                <h2>5</h2>
                <p>New Registrations</p>
            </div>
            <div class="card stat-card">
                <h2>8</h2>
                <p>Pending Reports</p>
            </div>
        </section>

        <!-- Main Content -->
        <section class="content-grid">
            <!-- Recent Patients -->
            <div class="card">
                <h3>Recent Patients</h3>
                <ul class="list">
                    <li v-for="p in 5" :key="p">Patient {{ p }}</li>
                </ul>
            </div>

            <!-- Activity Feed -->
            <div class="card">
                <h3>Activity Feed</h3>
                <ul class="list">
                    <li>✔ New patient added</li>
                    <li>✔ Appointment scheduled</li>
                    <li>✔ Report uploaded</li>
                    <li>✔ Patient discharged</li>
                </ul>
            </div>
        </section>
    </div>
</template>

<script setup>
import { KeepAlive, Teleport } from 'vue';
import ComponentModal from '@/components/ComponentModal.vue';
import PatientForm from './PatientForm.vue';
import PatientTable from './PatientTable.vue';
import ToDo from './ToDo.vue';
import { ref } from 'vue';
const currentTab = ref(null)
const patientTabs = {
    PatientForm,
    PatientTable,
    ToDo,
}

</script>

<style scoped>
/* Dashboard Layout */
.dashboard {
    padding: 20px;
    background-color: var(--color-bg);
    color: var(--color-text);
    min-height: 100vh;
    box-sizing: border-box;
    transition: background 0.3s ease, color 0.3s ease;
}

/* Header */
.dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
}

.dashboard-header h1 {
    font-size: 28px;
    margin-bottom: 8px;
}

.dashboard-header p {
    font-size: 16px;
    color: var(--color-border);
    /* softer secondary text */
}

/* Stats Grid */
.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 20px;
    margin-bottom: 30px;
}

.stat-card {
    text-align: center;
}

.stat-card h2 {
    font-size: 32px;
    margin-bottom: 6px;
    color: var(--color-primary);
}

.stat-card p {
    font-size: 14px;
    text-transform: uppercase;
    color: var(--color-text);
    letter-spacing: 0.05em;
}

/* Content Grid */
.content-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 20px;
}

/* Card */
.card {
    background: var(--color-bg-secondary);
    padding: 20px;
    border-radius: 12px;
    box-shadow: var(--shadow);
}

.card h3 {
    margin-bottom: 12px;
    font-size: 18px;
}

/* List inside cards */
.list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.list li {
    padding: 10px;
    border-bottom: 1px solid var(--color-border);
    font-size: 14px;
}

.list li:last-child {
    border-bottom: none;
}
</style>
