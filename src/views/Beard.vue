<script setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useSettingsStore } from "@stores/settings";

// Componentes
import Item from "@components/Item.vue";
import VisualItem from "@components/VisualItem.vue";
import Colors from "@components/Colors.vue";

const store = useSettingsStore();
const router = useRouter();

onMounted(() => {
  if (store.creation) {
    router.push({ name: "Genetics" });
    return;
  }
  store.setCamera("Head");
});
</script>

<template>
  <div>
    <VisualItem :index="21" />
    <Item :index="22" />
    <Colors :index="23" />
  </div>
</template>
