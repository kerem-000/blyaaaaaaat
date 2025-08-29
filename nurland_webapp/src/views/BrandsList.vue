<template>
  <div class="brands-page">
    <div class="search-section">
      <input type="text" v-model="searchQuery" placeholder="Search materials" class="search-input" @input="liveSearch">
      <div v-if="searchQuery" class="results-dropdown">
        <div v-if="searchLoading" class="dropdown-item">Поиск...</div>
        <div v-else-if="searchResults.length > 0">
          <div
            v-for="material in searchResults"
            :key="material.id"
            @click="goToMaterials(material.brand)"
            class="dropdown-item"
          >
            {{ material.name }}
          </div>
        </div>
        <div v-else class="dropdown-item">Материалы не найдены.</div>
      </div>
    </div>

    <div v-if="loading" class="loading-message">Загрузка брендов...</div>
    <div v-else-if="error" class="error-message">Не удалось загрузить бренды.</div>

    <div v-else class="brands-grid">
      <div
        v-for="brand in brands"
        :key="brand.id"
        @click="goToMaterials(brand.id)"
        class="brand-item"
      >
        <img :src="brand.icon" :alt="brand.name" class="brand-logo">
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import debounce from 'lodash/debounce'; // Установи lodash, если его нет (npm install lodash)

export default {
  name: 'BrandsList',
  data() {
    return {
      brands: [],
      searchQuery: '',
      searchResults: [],
      loading: true,
      error: false,
      searchLoading: false,
    };
  },
  created() {
    this.fetchBrands();
    this.liveSearch = debounce(this.liveSearch, 300);
  },
  methods: {
    async fetchBrands() {
      try {
        const response = await axios.get('http://192.168.0.193:8000/api/brands/');
        this.brands = response.data;
      } catch (e) {
        console.error('Ошибка при загрузке брендов:', e);
        this.error = true;
      } finally {
        this.loading = false;
      }
    },
    async liveSearch() {
      if (!this.searchQuery) {
        this.searchResults = [];
        return;
      }

      this.searchLoading = true;
      try {
        const response = await axios.get(`http://192.168.0.193:8000/api/materials/?name=${this.searchQuery}`);
        this.searchResults = response.data;
      } catch (e) {
        console.error('Ошибка при поиске:', e);
        this.searchResults = [];
      } finally {
        this.searchLoading = false;
      }
    },
    goToMaterials(brandId) {
      this.$router.push({ name: 'materials', params: { brandId } });
    }
  }
};
</script>

<style scoped>
.brands-page {
  padding: 20px;
  background-color: #fff;
  min-height: 100vh;
  position: relative; /* Чтобы dropdown позиционировался относительно этого блока */
}
.search-section {
  position: relative;
  padding: 10px;
}
.search-input {
  width: 90%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  text-align: center;
}
.results-dropdown {
  position: absolute;
  top: 100%;
  left: 10px;
  right: 10px;
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  z-index: 10;
  max-height: 200px;
  overflow-y: auto;
}
.dropdown-item {
  padding: 10px;
  cursor: pointer;
  border-bottom: 1px solid #eee;
}
.dropdown-item:hover {
  background-color: #f7f7f7;
}
/* Остальные стили для брендов */
.brands-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 15px;
  padding-top: 20px;
}
.brand-item {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 150px;
  border-radius: 10px;
  background-color: #f7f7f7;
  cursor: pointer;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}
.brand-logo {
  max-width: 80%;
  max-height: 80%;
}
</style>
