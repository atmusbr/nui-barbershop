<script setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useSettingsStore } from "@stores/settings";

// Componentes
import Item from "@components/Item.vue";

const store = useSettingsStore();
const router = useRouter();

onMounted(() => {
  if (!store.creation) {
    router.push({ name: "Eyes" });
    return;
  }
  store.setCamera("Mouth");
});
</script>

<template>
  <div>
    <Item :index="35" centered />
    <Item :index="44" centered />
    <Item :index="34" centered />
    <Item :index="42" centered />
    <Item :index="41" centered />
  </div>
</template>
