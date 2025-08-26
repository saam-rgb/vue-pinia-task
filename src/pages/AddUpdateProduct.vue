<template>
<div class="form-wrapper">
    <form class="form">
    <div class="form-group">
      <label for="title">Title</label>
      <input id="title" v-model="product.title" type="text" class="input" />
    </div>

    <div class="form-group">
      <label for="price">Price ($)</label>
      <input id="price" v-model="product.price" type="number" class="input" />
    </div>

    <div class="form-group">
      <label for="description">Description</label>
      <textarea
        id="description"
        v-model="product.description"
        rows="3"
        class="input"
      ></textarea>
    </div>

    <div class="form-group">
      <label for="category">Category</label>
      <select id="category" v-model="product.category" class="input">
        <option>men's clothing</option>
        <option>women's clothing</option>
        <option>jewelery</option>
        <option>electronics</option>
      </select>
    </div>

    <div class="form-group">
      <label for="image">Image URL</label>
      <input id="image" v-model="product.image" type="url" class="input" />
      <img :src="product.image" alt="" width="400px">
    </div>

    <div class="form-group">
      <label for="rate">Rating (Rate)</label>git remote add origin git@gitlab.emdsys.com:saamsheron/vue-pinia-task.git
      <input id="rate" v-model="product.rating.rate" type="number" step="0.1" class="input" />
    </div>

    <div class="form-group">
      <label for="count">Rating (Count)</label>
      <input id="count" v-model="product.rating.count" type="number" class="input" />
    </div>

    <button type="submit" class="btn" @click.prevent="addProductData(product)">Save Product</button>
  </form>
</div>
</template>

<script setup>
import { reactive } from "vue";
import useProductStore from "@/stores/productStore";

const productStore=useProductStore()
const {addProduct}=productStore;
const productProp=defineProps({
  isOpen:Boolean
})
const productEmit=defineEmits({
  isOpen:Boolean
})
const product = reactive({
  // id: Math.round(performance.now()),
  title: "",
  price: '',
  description:"",
  category: "",
  image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  rating: {
    rate: '',
    count: '',
  },
});

const addProductData=(product)=>{
  addProduct(product);
  // product.id=''
  product.title=''
  product.price=''
  product.description=''
  product.category=''
  product.category=''
  product.rating.rate=''
  product.rating.count=''
  
}

</script>

<style scoped>
.form-wrapper{
  /* width: 100%; */
  display: flex;
  justify-content: center;
  
}
.form {
  min-width: 400px;
  background: var(--card-bg);
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 4px 6px var(--card-shadow);
  border: 1px solid var(--card-border);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: background 0.3s, color 0.3s;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

label {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--card-text);
}

.input {
  padding: 0.6rem;
  border: 1px solid var(--card-border);
  border-radius: 8px;
  background: var(--card-bg);
  color: var(--card-text);
  transition: border 0.2s, background 0.3s;
}

.input:focus {
  border-color: var(--price-color);
  outline: none;
}

textarea.input {
  resize: none;
}

select.input {
  cursor: pointer;
}

.btn {
  margin-top: 12px;
  padding: 10px;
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
