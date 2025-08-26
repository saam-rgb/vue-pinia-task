<template>
    <div v-if="!productsList.length">Loading ...</div>
    <div class="card" v-else v-for="(product, key) in productsList" :key="key">
        <img :src="product.image" :alt="product.title" class="card-img" />

        <div class="card-body">
            <h2 class="card-title">{{ product.title }}</h2>
            <p class="card-description">{{ product.description }}</p>

            <div class="card-meta">
                <span class="price">${{ product.price }}</span>
                <span class="category">{{ product.category }}</span>
            </div>

            <div class="rating">
                ⭐ {{ product.rating?.rate }} ({{ product.rating?.count }} reviews)
            </div>

            <div class="button-wrapper">
                <button class="btn">Edit</button>
                <button class="btn" @click="products.deleteProducts(product.id)">Delete</button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted } from 'vue';
import useProductStore from '@/stores/productStore';
import { storeToRefs } from 'pinia';

const products = useProductStore()
const {productsList}=storeToRefs(products)
console.log('productsList',productsList)


onMounted(() => {
    products.fetchProducts();
})

</script>

<style scoped>
/* Card Styles */
.card {
    max-width: 320px;
    border: 1px solid var(--card-border);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 4px 6px var(--card-shadow);
    background: var(--card-bg);
    display: flex;
    flex-direction: column;
    transition: background 0.3s, color 0.3s;
}

.card-img {
    width: 100%;
    height: 220px;
    object-fit: contain;
    background: #f9fafb;
}

.card-body {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.card-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--card-text);
}

.card-description {
    font-size: 0.875rem;
    color: var(--card-subtext);
    height: 40px;
    overflow: hidden;
    text-overflow: ellipsis;
}

.card-meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.9rem;
    margin-top: 0.5rem;
    color: var(--card-subtext);
}

.price {
    font-weight: 700;
    color: var(--price-color);
}

.rating {
    font-size: 0.85rem;
    color: var(--rating-color);
}

.btn {
    margin-top: 12px;
    padding: 8px 12px;
    background: var(--btn-bg);
    color: var(--btn-text);
    font-weight: 500;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.2s;
}

.btn:hover {
    background: var(--btn-bg-hover);
}
</style>
