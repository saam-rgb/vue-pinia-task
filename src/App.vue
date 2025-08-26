<template>

    <div v-bind="directionObject" id="app-vue">
        <NavBar />
        <main>

            <router-view v-slot="{ Component }">
                <KeepAlive include="editForm, PatientForm">
                    <component :is="Component">
                        <template #title="{ isEdit }">
                            <p>{{ isEdit ? "Edit Patient" : "Add Patient" }}</p>
                        </template>
                    </component>
                </KeepAlive>
            </router-view>
        </main>
        <Footer />
    </div>
</template>

<script setup>
import { reactive, watch, KeepAlive } from 'vue';
import NavBar from './components/NavBar.vue';
import Footer from './components/Footer.vue';
import { useThemeStore } from './stores';
import { storeToRefs } from 'pinia';


const themeStore = useThemeStore()
const { themeToggle } = storeToRefs(themeStore)
const directionObject = reactive(
    {
        style: '',
        class: ''
    }
)

watch(themeToggle, () => {
    console.log('themeToggle', themeToggle.value)

    if (themeToggle.value) {
        directionObject.class = 'dark'
    } else {
        directionObject.class = ''
    }
})

const handleDirection = () => {
    if (directionObject.style.direction === 'rtl') {
        directionObject.style.direction = 'ltr'
    } else if (directionObject.style.direction === 'ltr') {
        directionObject.style.direction = 'rtl'
    }
    return directionObject.style.direction
}

</script>

<style>
main {
    padding: 30px;
    flex: 1;
}
#app-vue{
    display: flex;
    flex-direction: column;
}
#app {
    height: 100vh;
}
</style>