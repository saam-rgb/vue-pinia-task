import { defineAsyncComponent } from "vue"
import Home from "@/pages/Home.vue"

// import PatientForm from "@/pages/PatientForm.vue"
import PatientTable from "@/pages/PatientTable.vue"

import { createRouter, createWebHistory } from "vue-router"
import Products from "@/pages/Products.vue"
import AddUpdateProduct from "@/pages/AddUpdateProduct.vue"


const routes = [
    {
        path: '/',
        name:'Home',
        component: Home
    },
    {
        path: '/form',
        name:'PatientForm',
        component: defineAsyncComponent(()=>import("@/pages/PatientForm.vue"))
    },
    {
        path: '/form/:id',
        name:'editForm',
        component: defineAsyncComponent({
            loader: () => import("@/pages/PatientForm.vue"),
            loadingComponent: import('@/pages/Error.vue'),
            errorComponent: () => import('@/pages/Error.vue'),
            delay: 50000, // ms before showing loading
            timeout: 300// fail after 3s
        })
    },
    {
        path: '/table',
        name:'Table',
        component: PatientTable
    },
     {
        path: '/products',
        name:'Product',
        component: Products
    },
    //  {
    //     path: '/product-form',
    //     name:'addProduct',
    //     component: AddUpdateProduct
    // },
    //  {
    //     path: '/product-form/:id',
    //     name:'editProduct',
    //     component: AddUpdateProduct
    // },
     { path: '/:pathMatch(.*)*', name: 'NotFound', component: import('@/pages/Error.vue') }
]

const router=createRouter({
    history:createWebHistory(),
    routes,
})

export default router;