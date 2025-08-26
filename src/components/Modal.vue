<template>
    <div class="modal-mask"></div>
    <div class="delete-modal">
        <div class="content">
            <slot :text="deleteMessage">Do you want to delete </slot>
        </div>

        <div class="footer">
            <div v-if="$slots['checkbox-label']">
                <input type="checkbox">
                <slot name="checkbox-label">Check the checkBox</slot>
            </div>
            <div class="button-wrapper">
                <button @click="onCancel()">Cancel</button>
                <button @click="onDelete()">Delete</button>
            </div>
        </div>
    </div>
</template>

<script setup>
defineProps({
    onDelete: Function,
    onCancel: Function,
    pName: Object,
    deleteMessage: {
        type: String,
        default: 'Do you want to delete '
    }
})

</script>

<style scoped>
.modal-mask {
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    width: 100vw;
    background: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(2px);
    display: flex;
    align-items: center;
    justify-content: center;
}

.delete-modal {
    position: fixed;
    top: 10%;
    left: 50%;
    transform: translatex(-50%);
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    width: 300px;
    height: 100px;
    background: #fefefe;
    border: 1px solid #eeeeee;
    border-radius: 4px;
    gap: 20px;
}

.footer {
    display: flex;
    justify-content: space-between;
}

.button-wrapper {
    display: flex;
    gap: 20px;
}
</style>