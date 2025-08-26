import { deleteProduct, getProduct, postProduct } from "@/api/productApi";
import { defineStore } from "pinia";
import { ref } from "vue";

const useProductStore = defineStore('product', () => {
    const productsList = ref([])
    let idCount=1234

    const fetchProducts = async () => {
        try {
            const res = await getProduct()
            productsList.value = res.data
            console.log('response data', productsList.value)
        } catch (error) {
            console.error('error', error)
        }
    }

   

    const addProduct = (data) => {
        productsList.value.push({  ...data,id: Math.round(performance.now()), })
        console.log('productsList',data)
    }

    const findProduct = (data) => {
        return productsList.value.find(pid => pid.id === data)
    }
    const updateProduct = (id, newData) => {
        const idx = productsList.value.findIndex(p => p.id === id)
        if (idx !== -1) {
            productsList.value[idx] = { ...productsList.value[idx], ...newData }
        }
    }

    const deleteProducts = async (id) => {
    try {
        const res = await deleteProduct(id)
        const findProduct=productsList.value.filter(product=>product.id!==res.data.id)
        productsList.value=findProduct
        console.log('response data', res.data)
        console.log('response data', productsList.value)
    } catch (error) {
console.error('error', error)
    }
}

    return {productsList, fetchProducts, addProduct, findProduct, updateProduct, deleteProducts }
})

export default useProductStore