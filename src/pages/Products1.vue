<template>
  <div style="margin:100px 0;">
    <h2>Products</h2>
    <!-- <button @click="addProduct">+ Add Product</button> -->
    <button @click="openModal">+ Add Product</button>

    <div>
      <ul class="card">
        <li v-for="product in Products" :key="product.id">
          <div class="card-container">
            <div class="card-info">
              <img :src="product.image" alt="Product image" />
              <p><strong>ID:</strong> {{ product.id }}</p>
              <p class="title"><strong>Title:</strong> {{ product.title.split(' ').slice(0, 6).join(' ')
              }}...</p>
              <p class="price"><strong>Price:</strong> ${{ product.price }}</p>
              <p><strong>Category:</strong> {{ product.category }}</p>
            </div>
            <div class="card-btn">
              <button class="edit" @click="editProduct(product.id)">Edit</button>
              <button class="delete" @click="removeProduct(product.id)">Delete</button>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>

  <!-- Add Product Modal -->
  <div v-if="showModal" class="modal-overlay">
    <div class="modal-content">
      <h3>Add New Product</h3>
      <form @submit.prevent="submitProduct">
        <input v-model="form.title" type="text" placeholder="Title" required />
        <input v-model.number="form.price" type="number" step="0.01" placeholder="Price" required />
        <input v-model="form.category" type="text" placeholder="Category" required />
        <input type="file" @change="handleImageUpload" accept="image/*" />
        <div v-if="form.image" style="margin-top: 10px;">
          <img :src="form.image" alt="Preview" style="width: 100%; max-height: 200px; object-fit: contain;" />
        </div>

        <div class="modal-buttons">
          <button type="submit">{{ isEdit ? 'Update' : 'Add' }}</button>
          <button type="button" class="cancel" @click="closeModal">Cancel</button>
        </div>
      </form>
    </div>
  </div>

</template>

<script setup>
import { onMounted, ref } from "vue";
// import {getProduct,postProduct,updateProduct,deleteProduct,} from "../Axiox/ProductApi";
import { getProduct, postProduct, updateProduct, deleteProduct } from "@/api/productApi";

const Products = ref([]);
const showModal = ref(false);
const form = ref({
  title: '',
  price: 0,
  category: '',
  image: '',
});
const isEdit = ref(false);
const editId = ref(null);

const fetchProducts = async () => {
  try {
    const res = await getProduct();
    Products.value = res.data;
    console.log("Fetched Products:", Products.value);
  } catch (err) {
    console.error("Error fetching Products:", err);
  }
};

const handleImageUpload = (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    form.value.image = reader.result;
  };
  reader.readAsDataURL(file);
};

const openModal = () => {
  form.value = {
    title: '',
    price: 0,
    category: '',
    image: '',
  };
  showModal.value = true;
  isEdit.value = false;
  editId.value = null;
};

const closeModal = () => {
  showModal.value = false;
};

const submitProduct = async () => {
  try {
    if (isEdit.value) {
      const updated = { ...form.value };
      const res = await updateProduct(editId.value, updated);
      Products.value = Products.value.map((p) =>
        p.id === editId.value ? res.data : p
      );
    } else {
      const lastId = Products.value.length
        ? Math.max(...Products.value.map((p) => p.id))
        : 0;

      const newProduct = {
        id: lastId + 1,
        ...form.value,
      };

      const res = await postProduct(newProduct);
      Products.value.push({ ...res.data, id: newProduct.id });
    }
    closeModal();
  } catch (err) {
    console.error("Error creating product:", err);
  }
};

const editProduct = (id) => {
  console.log(id, "jhfkhdsg");

  const product = Products.value.find((p) => p.id === id);
  if (!product) return;

  form.value = { ...product };
  isEdit.value = true;
  editId.value = id;
  console.log("editId.value", editId.value);

  showModal.value = true;
};

const removeProduct = async (id) => {
  try {
    await deleteProduct(id);
    Products.value = Products.value.filter((p) => p.id !== id);
  } catch (err) {
    console.error("Error deleting Product:", err);
  }
};

onMounted(() => {
  fetchProducts()
});

</script>

<style scoped>
li {
  list-style: none;
}

h2 {
  font-size: 30px;
  font-weight: bold;
  text-align: center;
  color: #333;
  margin-bottom: 25px;
}

button {
  padding: 10px 20px;
  background-color: #62d2a2;
  color: white;
  border-radius: 5px;
  font-size: 16px;
  border: 2px solid #62d2a2;
  margin: 5px;
  cursor: pointer;
}

.card {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  margin-top: 50px;
}

.card-container {
  width: 280px;
  background-color: #fff;
  border-radius: 10px;
  padding: 15px;
  border: 1px solid #e0e0e0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.card-container:hover {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.card-info {
  text-align: left;
  width: 100%;
}

.card-info img {
  width: 100%;
  height: 200px;
  object-fit: contain;
  border-radius: 8px;
  margin-bottom: 15px;
  transition: transform 0.3s ease;
}

.card-info img:hover {
  transform: scale(1.05);
}

.card-info p {
  margin: 6px 0;
  font-size: 14px;
  color: #333;
}

.card-info .title {
  font-size: 16px;
  font-weight: 600;
  color: #222;
}

.card-info .price {
  font-size: 16px;
  font-weight: 700;
  color: #b12704;
  background-color: #fef7f0;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
  margin-top: 4px;
}

.card-btn {
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-top: 10px;
  gap: 10px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.card-container:hover .card-btn {
  opacity: 1;
}

.card-btn .edit {
  background-color: #007185;
}

.card-btn .delete {
  background-color: #d62828;
}

.card-btn button {
  flex: 1;
  padding: 8px 10px;
  font-size: 14px;
  border: none;
  color: white;
  border-radius: 5px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.card-btn button:hover {
  opacity: 0.9;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.modal-content {
  background: white;
  padding: 25px;
  border-radius: 10px;
  width: 400px;
  max-width: 90%;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
  animation: fadeIn 0.3s ease;
}

.modal-content h3 {
  margin-bottom: 15px;
  font-size: 22px;
  text-align: center;
  color: #333;
}

.modal-content form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.modal-content input {
  padding: 10px;
  font-size: 14px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

.modal-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  gap: 10px;
}

.modal-buttons button {
  flex: 1;
  padding: 10px;
  font-size: 14px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  color: white;
  background-color: #007185;
  transition: background-color 0.3s ease;
}

.modal-buttons .cancel {
  background-color: #d62828;
}

.modal-buttons button:hover {
  opacity: 0.9;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
