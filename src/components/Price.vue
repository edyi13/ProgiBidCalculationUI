<template>
  <div class="field">
    <label for="price">
      Base price (USD)
    </label>
    <input 
          id="price" 
          type="number" 
          min="0" step="1" 
          :value="value"
          @input="onInput" 
          inputmode="decimal"
    />
  </div>
  
</template>

<script>
import Swal from "sweetalert2";

export default {
  name: "Price",
  props: { 
    value: { 
      type: [Number, String], 
      required: true 
    } 
  },
  methods: {
    onInput(e) {
      const value = e.target.value === "" ? 0 : Number(e.target.value);
      if (value < 0) {
        Swal.fire({
          icon: "warning",
          title: "Invalid price",
          text: "Base price must be greater than 0.",
          timer: 3500,
          showConfirmButton: false,
          background: "#ffffff",
          color: "#111827"
        });
        return;
      }
      this.$emit("update:value", Number.isNaN(value) ? 0 : value);
    }
  }
};
</script>

<style scoped>
.field {
  display: grid;
  gap: .5rem;
}

label {
  font-weight: 600;
}

input {
  padding: .5rem .75rem;
  border: 1px solid #d1d5db;
  border-radius: .5rem;
}

.error {
  color: #b91c1c;
}
</style>