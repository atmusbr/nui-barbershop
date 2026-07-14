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
  if (!store.creation) {
    router.push({ name: "Eyes" });
    return;
  }
  store.setCamera("Head");
});
</script>

<template>
  <div>
    <VisualItem :index="9" />
    <Colors :index="10" />
    <Colors :index="11" />
    <VisualItem :index="21" />
    <Item :index="22" />
    <Colors :index="23" />
    <VisualItem :index="46" />
    <Item :index="47" />
    <Colors :index="48" />
    <VisualItem :index="24" />
    <Item :index="25" />
    <Colors :index="26" makeup />
    <VisualItem :index="15" />
    <Item :index="16" />
    <Colors :index="17" makeup />
    <VisualItem :index="12" />
    <Item :index="13" />
    <Colors :index="49" />
    <Colors :index="50" />
  </div>
</template>
