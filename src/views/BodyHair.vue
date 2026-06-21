<script setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useSettingsStore } from "@stores/settings";

// Componentes
import Item from "@components/Item.vue";
import Colors from "@components/Colors.vue";

const store = useSettingsStore();
const router = useRouter();

onMounted(() => {
  if (store.creation) {
    router.push({ name: "Genetics" });
    return;
  }
  store.setCamera("Chest");
});
</script>

<template>
  <div>
    <Item :index="46" />
    <Item :index="47" />
    <Colors :index="48" />
  </div>
</template>
