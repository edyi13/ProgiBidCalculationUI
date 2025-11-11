<template>
  <div class="field">
    <label for="type">
      Vehicle type
    </label>
    <select 
          id="type" 
          :value="value" 
          @change="$emit('update:value', Number($event.target.value))">
      <option :value="0">
        Common
      </option>
      <option :value="1">
        Luxury
      </option>
    </select>
  </div>
</template>

<script>
export default { name: "VehicleType", props: { value: { type: Number, required: true } } };
</script>

<style scoped>
.field {
  display: grid;
  gap: .5rem;
}

select {
  padding: .5rem .75rem;
  border: 1px solid #d1d5db;
  border-radius: .5rem;
}
</style>
