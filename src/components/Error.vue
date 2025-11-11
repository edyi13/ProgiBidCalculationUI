<template>
    <div v-if="message" class="toast" role="status" aria-live="polite">
        {{ message }}
    </div>
</template>

<script>
export default {
    name: "Error",
    props: {
        message: {
            type: String,
            default: ""
        }
    }
};
</script>

<style scoped>
.toast {
    background: #fef2f2;
    color: #991b1b;
    padding: .75rem;
    border: 1px solid #fecaca;
    border-radius: .5rem;
}
</style>