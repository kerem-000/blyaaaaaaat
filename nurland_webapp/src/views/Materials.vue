<template>
  <div class="materials-list-page">
    <div class="header">
      <button @click="$router.go(-1)" class="back-button">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left">
          <path d="m15 18-6-6 6-6"/>
        </svg>
      </button>
      <h2>Материалы бренда</h2>
    </div>

    <div v-if="loading" class="loading-message">Загрузка...</div>

    <div v-else-if="error" class="error-message">
      Не удалось загрузить материалы. Пожалуйста, попробуйте позже.
    </div>

    <div v-else class="materials-grid">
      <div
        v-for="material in materials"
        :key="material.id"
        @click="goToItems(material.id)"
        class="material-item"
      >
        <p class="material-name">{{ material.name }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'MaterialsList',
  props: ['brandId'], // Получаем brandId из URL
  data() {
    return {
      materials: [],
      loading: true,
      error: false,
    }
  },
  created() {
    this.fetchMaterials()
  },
  methods: {
    async fetchMaterials() {
      try {
        // Делаем запрос к API, используя brandId из URL
        const response = await axios.get(
          `http://192.168.0.193:8000/api/materials/?brand_id=${this.brandId}`,
        )
        this.materials = response.data
      } catch (e) {
        console.error('Ошибка при загрузке материалов:', e)
        this.error = true
      } finally {
        this.loading = false
      }
    },
    goToItems(materialId) {
      // Переход на страницу изделий с ID материала
      this.$router.push({ name: 'items', params: { materialId } })
    },
  },
}
</script>

<style scoped>
.header {
  display: flex;
  justify-content: center;
  align-items: center;
}
.back-button {
  background: none;
  border: none;
  position: absolute;
  left: 30px;
  cursor: pointer;
}
/* Здесь можно добавить стили для страницы */
.materials-list-page {
  padding: 20px;
  background-color: #fff;
  min-height: 100vh;
  font-family: Arial, sans-serif;
  text-align: center;
}
.materials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}
.material-item {
  cursor: pointer;
  padding: 15px;
  border: 1px solid #ccc;
  background-color: #f7f7f7;
  border-radius: 8px;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}
.material-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
</style>
