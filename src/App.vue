<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterView } from 'vue-router'
import AppSidebar from '@/components/AppSidebar.vue'

const route = useRoute()
const exibirSidebar = computed(() => route.path !== '/login')
</script>

<template>
  <div class="layout-principal">
    <AppSidebar v-if="exibirSidebar" />
    <router-view class="router-view" />
  </div>
</template>

<style>
body {
  margin: 0;
  padding: 0;
}

.layout-principal {
  display: flex;
  height: 100vh;
  overflow: hidden;
}
.router-view{
  flex: 1;
  overflow-y: auto;
}


</style>