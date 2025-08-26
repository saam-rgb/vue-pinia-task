<template>
    <footer>
        <div class="footer-container">
            <!-- Branding -->
            <div class="footer-brand">
                <p>Saam <span>Sheron</span></p>
                <small>&copy; 2025 All Rights Reserved</small>
            </div>

            <!-- Quick Links -->
            <div class="footer-links">
                <!-- <h4>Quick Links</h4> -->
                <router-link v-for="(navItem, i) in navList" :key="i" :to="navItem.url" class="footer-link">
                    {{ navItem.title }}
                </router-link>
            </div>

            <!-- Contact / Social -->
            <div class="footer-contact">
                <h4>Contact</h4>
                <p>Email: info@example.com</p>
                <p>Phone: +91 1234567890</p>
                <div class="social-icons">
                    <!-- Placeholder for icons -->
                    <span>🌐</span> <span>📘</span> <span>🐦</span>
                </div>
            </div>
        </div>
    </footer>
</template>

<script setup>
const navList = [
    { title: "Home", url: "/" },
    { title: "Patients", url: "/table" },
    { title: "Forms", url: "/form" },
    { title: "Reports", url: "/reports" }
];
</script>

<style scoped>
footer {
    background-color: var(--navbar-bg);
    color: var(--navbar-text);
    padding: 40px 20px;
    box-shadow: var(--shadow);
    margin-top: 40px;
}

.footer-container {
    display: flex;
    justify-content: space-between;
    gap: 30px;
    flex-wrap: wrap;
}

/* Branding */
.footer-brand p {
    font-size: 20px;
    font-weight: 700;
    margin: 0;
}

.footer-brand p span {
    color: var(--logo-highlight);
}

.footer-brand small {
    display: block;
    margin-top: 6px;
    font-size: 12px;
    color: var(--color-border);
}

/* Quick Links */
.footer-links{
    display: flex;
    gap: 20px;
}
.footer-links h4,
.footer-contact h4 {
    margin-bottom: 12px;
    font-size: 16px;
}

.footer-link {
    display: block;
    color: var(--navbar-link);
    text-decoration: none;
    margin-bottom: 6px;
    transition: color 0.2s ease;
}

.footer-link:hover {
    color: var(--navbar-link-hover);
}

/* Contact */
.footer-contact p {
    margin: 4px 0;
    font-size: 14px;
    color: var(--color-text);
}

.social-icons span {
    margin-right: 8px;
    font-size: 18px;
}

/* Responsive */
@media (max-width: 768px) {
    .footer-container {
        flex-direction: column;
        align-items: flex-start;
    }
}
</style>
