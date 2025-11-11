<template>
  <div class="card" v-if="result">
    <div class="row">
      <span>
        Base price
      </span>
      <strong>
        {{ setCurrency(result.basePrice) }}
      </strong>
    </div>
    <div class="row">
      <span>
        Fees total
      </span>
      <strong>
        {{ setCurrency(result.feesTotal) }}
      </strong>
    </div>
    <div class="row total">
      <span>
        Total
      </span>
      <strong>
        {{ setCurrency(result.total) }}
      </strong>
    </div>
  </div>
</template>

<script>
export default {
  name: "Total",
  props: {
    result: { 
      type: Object, 
      default: null 
    } 
  },
  methods: { 
    setCurrency(value) { 
      return new Intl.NumberFormat('en-US', 
        { 
          style: 'currency', 
          currency: 'USD' 
        }).format(value);
    } 
  }
};
</script>

<style scoped>
.card {
  border: 1px solid #e5e7eb;
  border-radius: .75rem;
  padding: 1rem;
  display: grid;
  gap: .5rem;
}

.row {
  display: flex;
  justify-content: space-between;
}

.total strong {
  font-size: 1.1rem;
}
</style>
