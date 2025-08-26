import { defineStore } from "pinia";
import { ref } from "vue";

export const useThemeStore = defineStore('theme', () => {
    const themeToggle = ref(false)

    const changeTheme = () => {
        themeToggle.value = !themeToggle.value
        console.log('themeToggle.value', themeToggle.value)
    }

    return { themeToggle, changeTheme }
})