import { createRouter, createWebHistory } from 'vue-router'
import BrandsList from '../views/BrandsList.vue'
import Materials from '../views/Materials.vue'
import Items from '../views/Items.vue'

const routes = [
  {
    path: '/',
    name: 'brands',
    component: BrandsList,
  },
  {
    path: '/materials/:brandId',
    name: 'materials',
    component: Materials,
    props: true,
  },
  {
    path: '/items/:materialId',
    name: 'items',
    component: Items,
    props: true,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
