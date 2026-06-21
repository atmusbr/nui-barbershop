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
  if (!store.creation) {
    router.push({ name: "Eyes" });
    return;
  }
  store.setCamera("Head");
});
</script>

<template>
  <div>
    <Item :index="9" />
    <Colors :index="10" />
    <Colors :index="11" />
    <Item :index="21" />
    <Item :index="22" />
    <Colors :index="23" />
    <Item :index="46" />
    <Item :index="47" />
    <Colors :index="48" />
    <Item :index="24" />
    <Item :index="25" />
    <Colors :index="26" makeup />
    <Item :index="15" />
    <Item :index="16" />
    <Colors :index="17" makeup />
    <Item :index="12" />
    <Item :index="13" />
    <Colors :index="49" />
    <Colors :index="50" />
  </div>
</template>
