<template>
  <table v-if="fees?.length" class="tbl">
    <thead>
      <tr>
        <th>
          Fee
        </th>
        <th class="right">
          Amount
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="fee in fees" :key="fee.name">
        <td>{{ fee.name }}</td>
        <td class="right">{{ setCurrency(fee.amount) }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script>
export default {
  name: "Fee",
  props: { 
    fees: { 
      type: Array, 
      default: () => [] 
    } 
  },
  methods: { 
    setCurrency(value) 
    { 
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
.tbl {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: .5rem .75rem;
  border-bottom: 1px solid #e5e7eb;
}

.right {
  text-align: right;
}
</style>
