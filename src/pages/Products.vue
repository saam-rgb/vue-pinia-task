<template>
  <div class="header">
    <h1>Products</h1>
    <button class="btn btn-primary" @click="isOpen=!isOpen">+ Add Product</button>
  </div>
  <div class="products">
    <Card />
  </div>
<Teleport to=".products">
    <ComponentModal v-if="isOpen">
    <AddUpdateProduct :is-open="isOpen"/>
  </ComponentModal>
</Teleport>
</template>

<script setup>
import Card from '@/components/Card.vue';
import ComponentModal from '@/components/ComponentModal.vue';
import AddUpdateProduct from './AddUpdateProduct.vue';
import { ref,Teleport, watch } from 'vue';

const isOpen=ref(false)
const isEdit=ref(false)
watch(isOpen,()=>{
  console.log('isopen',isOpen)
})

</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding: 0 75px;
}

.header h1 {
  font-size: 1.5rem;
  font-weight: 600;
}

.btn-primary {
  background-color: var(--btn-primary-bg);
  color: var(--btn-primary-text);
}

.btn-primary:hover {
  background-color: var(--btn-primary-hover);
}

.products {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
}
</style>