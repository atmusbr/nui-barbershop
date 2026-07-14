<script setup>
import { useRoute, useRouter } from "vue-router";
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";

const props = defineProps({
  icon: {},
  to: {},
  title: {},
});

const route = useRoute();
const router = useRouter();
const store = useSettingsStore();

const navigate = () => {
  if (!store.blocked) router.push({ name: props.to });
};
</script>

<template>
  <button
    v-tooltip="title"
    :aria-label="title"
    class="group"
    @click="navigate"
  >
    <div
      :class="[
        'size-12 min-w-12 rounded-md flex items-center justify-center transition-colors',
        route.name == to
          ? theme.grayscale
            ? 'bg-white text-from'
            : 'bg-main text-mainText'
          : theme.grayscale
            ? 'bg-from/50 text-white group-hover:bg-white group-hover:text-from'
            : 'bg-from/50 text-main group-hover:bg-main group-hover:text-mainText',
      ]"
    >
      <component :is="icon" class="size-7" />
    </div>
  </button>
</template>
