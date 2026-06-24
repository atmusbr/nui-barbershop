<script setup>
import { computed } from "vue";
import { useSettingsStore } from "@stores/settings";
import { hairColors, makeupColors } from "@/data";

// Ícones
import Check from "@icons/Check.vue";

const props = defineProps({
  index: {},
  makeup: { type: Boolean },
});

const store = useSettingsStore();
const component = computed(() => store.components[props.index]);
const colors = computed(() => (props.makeup ? makeupColors : hairColors));

const select = (i) => {
  if (component.value) {
    component.value.selected = i;
    store.update();
  }
};
</script>

<template>
  <div>
    <p class="text-white/50">{{ component?.title || "-" }}</p>
    <div class="bg-from/50 rounded-md py-5 px-6 grid grid-cols-11 gap-2">
      <button
        v-for="(color, i) in colors"
        :key="i"
        :class="[
          'relative aspect-square rounded-md ring-1 flex items-center justify-center transition',
          component?.selected === i
            ? 'ring-white/50'
            : 'ring-white/20 hover:ring-white/50',
        ]"
        :style="{ backgroundColor: color }"
        @click="select(i)"
      >
        <Check
          v-if="component?.selected === i"
          class="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 text-white/50"
        />
      </button>
    </div>
  </div>
</template>
