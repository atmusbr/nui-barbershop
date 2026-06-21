<script setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useSettingsStore } from "@stores/settings";

// Componentes
import Item from "@components/Item.vue";
import Genetics from "@components/Genetics.vue";

const store = useSettingsStore();
const router = useRouter();

onMounted(() => {
  if (!store.creation) {
    router.push({ name: "Eyes" });
    return;
  }
  store.setCamera("Body");
});
</script>

<template>
  <div>
    <div class="grid grid-cols-2 gap-6">
      <Genetics :index="0" />
      <Genetics :index="1" />
    </div>
    <Item :index="2" people centered />
  </div>
</template>
