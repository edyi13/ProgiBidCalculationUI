<template>
  <section class="wrap">
    <h1>Vehicle Bid Calculator</h1>

    <div class="grid">
      <Price :value="basePrice" @update:value="onPrice" />
      <VehicleType :value="vehicleType" @update:value="onType" />
    </div>

    <Fee :fees="result?.fees" />
    <Total :result="result" />
  </section>
</template>

<script>
import client from "../api/axiosClient.js";
import Price from "../components/Price.vue";
import VehicleType from "../components/VehicleType.vue";
import Fee from "../components/Fee.vue";
import Total from "../components/Total.vue";

export default {
  name: "BidCalculator",
  components: { Price, VehicleType, Fee, Total },
  data() {
    return {
      basePrice: 0,
      vehicleType: 0,
      result: null,
      timeout: null,
    };
  },
  mounted() {
    this.requestCalc();
  },
  methods: {
    onPrice(value) {
      this.basePrice = Number(value || 0);
      this.debounceCalc();
    },
    onType(type) {
      this.vehicleType = Number(type);
      this.debounceCalc();
    },
    debounceCalc() {
      clearTimeout(this.timeout);
      this.timeout = setTimeout(this.requestCalc, 300);
    },
    async requestCalc() {
      ;
      try {
        const res = await client.post("/calc/price",
          { 
            basePrice: Number(this.basePrice), 
            vehicleType: this.vehicleType 
          }
        );
        this.result = res.data;
      } catch (e) {
        console.error(e);
      }
    }
  }
};
</script>

<style scoped>
.wrap {
  max-width: 720px;
  margin: 2rem auto;
  display: grid;
  gap: 1rem;
  padding: 0 1rem;
}

.grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
}
</style>
