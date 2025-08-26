<template>
  <div class="not-found">
    <h1>404</h1>
    <p class="headline">Oops! Page not found</p>
    <p class="description">
      The page you’re looking for doesn’t exist or may have been moved.
    </p>

    <router-link to="/" class="home-btn">Go Home</router-link>
  </div>
</template>

<script setup>
// Static component – no JS logic needed
</script>

<style scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  color: #333;
  text-align: center;
  padding: 20px;
}

.not-found h1 {
  font-size: 8rem;
  margin: 0;
  font-weight: bold;
  color: #222;
}

.not-found .headline {
  font-size: 2rem;
  margin: 10px 0;
}

.not-found .description {
  font-size: 1rem;
  color: #666;
  margin-bottom: 30px;
}

.home-btn {
  display: inline-block;
  padding: 12px 24px;
  background: #007bff;
  color: #fff;
  font-size: 1rem;
  text-decoration: none;
  border-radius: 6px;
  transition: background 0.3s ease;
}

.home-btn:hover {
  background: #0056b3;
}
</style>
