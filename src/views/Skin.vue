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
  store.setCamera("Chest");
});
</script>

<template>
  <div>
    <Item :index="52" />
    <Item :index="53" />
    <Item :index="4" people centered />
    <Item :index="54" />
    <Item :index="55" />
  </div>
</template>
