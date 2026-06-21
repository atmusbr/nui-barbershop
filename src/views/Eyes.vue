<script setup>
import { onMounted } from "vue";
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";

// Componentes
import Item from "@components/Item.vue";
import Colors from "@components/Colors.vue";

const store = useSettingsStore();

onMounted(() => {
  store.setCamera("Eye");
});
</script>

<template>
  <div>
    <Item v-if="store.creation || theme.eyeColorAtBarbershop" :index="3" />
    <Item v-if="store.creation" :index="14" centered />
    <Item :index="18" />
    <Item :index="19" />
    <Colors :index="20" />
    <Item v-if="store.creation" :index="43" centered />
    <Item v-if="store.creation" :index="33" centered />
  </div>
</template>
