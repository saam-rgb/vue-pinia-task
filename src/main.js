import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router';

import './assets/main.css'
import { usePatientStore } from './stores';

const pinia = createPinia()
const app=createApp(App)

app.use(pinia).use(router).mount('#app')  
app.directive('highlight', {
    mounted(el, binding) {
        const value = Number(el.innerText)
        if (value > binding.value) {
            el.style.backgroundColor = 'yellow'
        }
    },
    updated(el, binding) {
        const value = Number(el.innerText)
        el.style.backgroundColor = value > binding.value ? 'yellow' : ''
    }
})
app.directive('focus',{
    mounted(el){
        
            el.focus()
        
    },
  
  
})

const store=usePatientStore()

window.addEventListener('beforeunload',()=>{
  localStorage.setItem('patient-data',JSON.stringify(store.patientDataList));
})

const savedData=JSON.parse(localStorage.getItem('patient-data'))||[]
if(savedData){
    store.patientDataList=savedData
}



//best practice to use pinia before router
