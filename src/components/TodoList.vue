<template>
    <h3 v-if="incompleteList.length > 0">To Do</h3>
    <div class="list-data" v-for="(list, key) in listProps.todoList" :key="key">
        <div class="list-left" :class="{ completed: list.done }">
            <input type="checkbox" name="" id="" v-model="list.done">
            <p>{{ list.text }}</p>
        </div>
        <div class="list-right">
            <button @click="editList(list.id)">edit</button>
            <button>del</button>
        </div>
    </div>

    <h3 v-if="completedList.length > 0">Completed</h3>
    <div class="list-data" v-for="(list, key) in completedList" :key="key">
        <div class="list-left" :class="{ completed: list.done }">
            <input type="checkbox" name="" id="" v-model="list.done">
            <p>{{ list.text }}</p>
        </div>
        <div class="list-right">
            <button disabled>edit</button>
            <button disabled>del</button>
        </div>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue';

const listProps = defineProps({
    todoList: Array
})

const listEmits= defineEmits(['edit','delete'])

const incompleteList=computed(()=>{
    return listProps.todoList.filter(comp=>comp.done===false)
})
const completedList=computed(()=>{
    return listProps.todoList.filter(comp=>comp.done===true)
})

const editList = (id) => {
    // const filterData=listProps.todoList.filter(lid=>lid.id==id)
    listEmits('edit', id)
}



</script>

<style scoped>
.list-data,
.list-left,
.list-right {
    display: flex;
}

.list-data {
    justify-content: space-between;
    padding: 15px 20px;
    border-bottom: 1px solid #dddddd;
    margin-bottom: 20px;
}

.list-left,
.list-right {
    gap: 20px;
}

.completed{
    text-decoration: line-through;
}
</style>