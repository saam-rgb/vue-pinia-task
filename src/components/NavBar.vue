<script setup>
import { useThemeStore } from '@/stores';
import { reactive, ref } from 'vue';

const themeStore = useThemeStore()
const directionObject = reactive(
    {
        style: { direction: 'ltr' },
        class: ''
    }
)

const themeToggle = () => {
    themeStore.changeTheme()
}

const navList = [
    { title: 'Home', url: '/' },
    { title: 'Form', url: '/form' },
    { title: 'Table', url: '/table' },
    { title: 'Products', url: '/products' },
    // { title: 'Add Product', url: '/product-form' },
]

const handleDirection = () => {
    if (directionObject.style.direction === 'rtl') {
        directionObject.style.direction = 'ltr'
    } else if (directionObject.style.direction === 'ltr') {
        directionObject.style.direction = 'rtl'
    }
    return directionObject.style.direction
}

</script>

<template>
    <header v-bind="directionObject">
        <!-- Logo -->
        <div class="logo">
            <p>Saam <span>Sheron</span></p>
        </div>

        <!-- Navigation -->
        <nav>
            <div class="nav-links">
                <router-link v-for="(navItem, i) in navList" :key="i" :to="navItem.url" class="nav-link">
                    {{ navItem.title }}
                </router-link>
            </div>

            <!-- Action Buttons -->
            <div class="button-wrapper">
                <button @click="handleDirection">RTL / LTR</button>
                <button @click="themeToggle">Toggle Theme</button>
            </div>
        </nav>
    </header>
</template>

<style scoped>
/* Navbar Container */
header {
    padding: 16px 32px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--navbar-bg);
    color: var(--navbar-text);
    box-shadow: var(--shadow);
    transition: background 0.3s ease, color 0.3s ease;
    flex-wrap: wrap;
    gap: 12px;
}

/* Logo */
.logo p {
    font-family: "Mulish", sans-serif;
    font-size: 22px;
    font-weight: 700;
    margin: 0;
    color: var(--navbar-text);
}

.logo p span {
    color: var(--logo-highlight);
}

/* Navigation */
nav {
    display: flex;
    align-items: center;
    gap: 24px;
    flex-wrap: wrap;
}

/* Links */
.nav-links {
    display: flex;
    gap: 16px;
}

.nav-link {
    color: var(--navbar-link);
    font-weight: 600;
    text-decoration: none;
    transition: color 0.2s ease, transform 0.2s ease;
    padding: 6px 8px;
    border-radius: 4px;
}

.nav-link:hover {
    color: var(--navbar-link-hover);
    background: rgba(255, 255, 255, 0.05);
    /* transform: translateY(-1px); */
}

/* Buttons */
.button-wrapper {
    display: flex;
    gap: 10px;
}

.button-wrapper button {
    background-color: var(--color-primary);
    color: #fff;
    border: none;
    padding: 6px 14px;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    transition: background 0.2s ease, transform 0.2s ease;
}

.button-wrapper button:hover {
    background-color: var(--color-primary-hover);
    transform: translateY(-1px);
}

/* Responsive */
@media (max-width: 768px) {
    header {
        flex-direction: column;
        align-items: flex-start;
    }

    nav {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
    }
}
</style>
