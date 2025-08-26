<template>
    <div class="todo">
        <div class="todo-header">
            <h2>ToDo's</h2>
            <small><strong>Close</strong></small>
        </div>
        <div class="todo-search">
            <input type="text" name="search" id="search" v-model="todoText" v-focus >
            <button @click="onSave(id,todoText)">+ Add</button>
        </div>
        <TodoList :todo-list="todoList" @edit="handleEdit"/>
    </div>
</template>

<script setup>
import TodoList from '@/components/TodoList.vue';
import { ref } from 'vue';

const todoText=ref('')
const todoList=ref([])

const onSave=(id=0,text='saam')=>{

    const index=todoList.value.findIndex(data=>data.id===id)
    if(index>-1){
todoList.value.index={...todoList.value.index, text}
    }
todoList.value.push({id:Math.round(performance.now()),text:todoText.value, done:false})
console.log('todoList.value',todoList.value)
todoText.value=''
}

const handleEdit=(payload)=>{
    const data=todoList.value.filter(data=>data.id===payload)
    todoText.value=data[0].text
    console.log('payload',data[0].text)
}
</script>

<style scoped>
.todo-header{
display: flex;
justify-content: space-between;
align-items: center;
}
h2{
    margin-bottom: 15px;
}
.todo {
    width: 100%;

}

.todo-search {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding-bottom: 10px;
    border-bottom: 1px solid #dddddd;
    margin-bottom: 20px;
}

.todo-search input {
    padding: 10px 20px;
    width: 100%;
    border-bottom-left-radius: 50px;
    border-top-left-radius: 50px;
    border: 1px solid #c5c5c5;
}

.todo-search button {
    padding: 11px 18px;
    width: 100px;
    border-bottom-right-radius: 50px;
    border-top-right-radius: 50px;

}
</style>