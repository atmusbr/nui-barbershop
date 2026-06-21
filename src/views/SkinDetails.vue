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
  store.setCamera("Head");
});
</script>

<template>
  <div>
    <Item :index="5" />
    <Item :index="51" />
    <Item :index="7" />
    <Item :index="8" />
    <Item :index="6" />
  </div>
</template>
