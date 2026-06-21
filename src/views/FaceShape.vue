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
    <Item :index="39" centered />
    <Item :index="40" centered />
    <Item :index="37" centered />
    <Item :index="38" centered />
    <Item :index="45" centered />
    <Item :index="36" centered />
  </div>
</template>
