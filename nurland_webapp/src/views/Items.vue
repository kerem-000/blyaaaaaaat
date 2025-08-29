<script>
import axios from 'axios';

export default {
  name: 'ItemsList',
  props: ['materialId'],
  data() {
    return {
      items: [],
      loading: true,
      error: false
    };
  },
  created() {
    this.fetchItems();
  },
  methods: {
    async fetchItems() {
      try {
        const response = await axios.get(`http://192.168.0.193:8000/api/items/?material_id=${this.materialId}`);
        this.items = response.data;
      } catch (e) {
        console.error('Ошибка при загрузке изделий:', e);
        this.error = true;
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>

<template>
  <div class="items-page">
    <div class="header">
      <button @click="$router.go(-1)" class="back-button">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left">
          <path d="m15 18-6-6 6-6"/>
        </svg>
      </button>
      <h2>Изделия</h2>
    </div>

    <div v-if="loading" class="loading-message">Загрузка...</div>
    <div v-else-if="error" class="error-message">Не удалось загрузить изделия.</div>

    <div v-else class="items-list">
      <div v-for="item in items" :key="item.id" class="item-card">
        <img :src="item.photo" :alt="item.name" class="item-photo">
        <div class="item-details">
          <p class="item-name">{{ item.name }}</p>
          <p class="item-price">{{ item.price }} TMT</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.items-page {
  padding: 20px;
  background-color: #fff;
  min-height: 100vh;
}
.header {
  display: flex;
  align-items: center;
  justify-content: center;
}
.back-button {
  position: absolute;
  left: 30px;
  background: none;
  border: none;
  cursor: pointer;
}
.page-title {
  margin: 0;
  margin-left: 10px;
}
.items-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.item-card {
  display: flex;
  align-items: center;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}
.item-photo {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 5px;
  margin-right: 15px;
}
.item-details {
  flex-grow: 1;
}
.item-name {
  font-weight: bold;
  margin: 0;
}
.item-price {
  color: #333;
  font-size: 1.1em;
  font-weight: bold;
}
</style>
