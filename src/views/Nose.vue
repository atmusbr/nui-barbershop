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
    <Item :index="27" centered />
    <Item :index="28" centered />
    <Item :index="29" centered />
    <Item :index="31" centered />
    <Item :index="32" centered />
    <Item :index="30" centered />
  </div>
</template>
