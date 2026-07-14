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
    <VisualItem :index="24" />
    <Item :index="25" />
    <Colors :index="26" makeup />
  </div>
</template>
