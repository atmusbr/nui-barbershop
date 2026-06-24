<script setup>
import { computed } from "vue";
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";
import { heritages } from "@/data";

// Ícones
import ChevronLeft from "@icons/ChevronLeft.vue";
import ChevronRight from "@icons/ChevronRight.vue";

const props = defineProps({ index: {} });

const store = useSettingsStore();
let holdInterval = null;
let holdTimeout = null;

const component = computed(() => store.components[props.index]);

const currentIndex = computed(() =>
  component.value && typeof component.value.selected === "number"
    ? heritages.findIndex((h) => h.code === component.value?.selected)
    : -1,
);

const currentHeritage = computed(() =>
  currentIndex.value === -1 ? null : heritages[currentIndex.value],
);

const prev = () => {
  if (!component.value) return;
  if (currentIndex.value - 1 < 0) {
    component.value.selected = heritages[heritages.length - 1]?.code || 27;
    return;
  }
  const h = heritages[currentIndex.value - 1];
  component.value.selected = h ? h.code : component.value.selected;
  if (h) store.update();
};

const next = () => {
  if (!component.value) return;
  if (currentIndex.value + 1 > heritages.length - 1) {
    component.value.selected = heritages[0]?.code || 13;
    return;
  }
  const h = heritages[currentIndex.value + 1];
  component.value.selected = h ? h.code : component.value.selected;
  if (h) store.update();
};

const startHold = (direction) => {
  direction === "up" ? next() : prev();
  stopHold();
  holdTimeout = setTimeout(() => {
    holdInterval = setInterval(() => {
      direction === "up" ? next() : prev();
    }, 100);
  }, 300);
};

const stopHold = () => {
  if (holdTimeout) {
    clearTimeout(holdTimeout);
    holdTimeout = null;
  }
  if (holdInterval) {
    clearInterval(holdInterval);
    holdInterval = null;
  }
};
</script>

<template>
  <div>
    <div class="flex items-center justify-between gap-4 text-white/50">
      <p>Parentesco {{ index === 0 ? "1" : "2" }}</p>
    </div>
    <div class="flex flex-col gap-2 bg-from/50 rounded-md h-40 p-2">
      <div class="relative flex-1 overflow-hidden">
        <button
          :class="[
            'absolute top-1/2 left-0 -translate-y-1/2 p-1 flex items-center justify-center',
            theme.grayscale ? 'text-white' : 'text-main',
          ]"
          @mousedown="startHold('down')"
          @mouseup="stopHold"
          @mouseleave="stopHold"
        >
          <ChevronLeft class="w-6 h-6" />
        </button>
        <img
          :src="currentHeritage ? `./images/${currentHeritage.image}` : ''"
          class="size-full object-contain object-center rounded opacity-90 pointer-events-none"
        />
        <button
          :class="[
            'absolute top-1/2 right-0 -translate-y-1/2 p-1 flex items-center justify-center',
            theme.grayscale ? 'text-white' : 'text-main',
          ]"
          @mousedown="startHold('up')"
          @mouseup="stopHold"
          @mouseleave="stopHold"
        >
          <ChevronRight class="w-6 h-6" />
        </button>
      </div>
      <p class="text-white/50 truncate text-center">
        {{ currentHeritage?.name || "-" }}
      </p>
    </div>
  </div>
</template>
