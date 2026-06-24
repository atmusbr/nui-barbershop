<script setup>
import { computed, ref } from "vue";
import { useEventListener } from "@vueuse/core";
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";
import { formatFixed } from "@utils/formatNumber";

// Componentes
import Slider from "@components/Slider.vue";

// Ícones
import ChevronLeft from "@icons/ChevronLeft.vue";
import ChevronRight from "@icons/ChevronRight.vue";
import Female from "@icons/Female.vue";
import Male from "@icons/Male.vue";

const props = defineProps({
  index: {},
  people: { type: Boolean },
  centered: { type: Boolean },
});

const store = useSettingsStore();
const sliderRef = ref(null);
let holdInterval = null;
let holdTimeout = null;
const pressed = ref(false);

useEventListener("mouseup", () => {
  const wasPressed = pressed.value;
  stopHold();
  if (wasPressed) {
    sliderRef.value?.stopScrubbing?.();
    sliderRef.value?.focus?.();
  }
});

const component = computed(() => store.components[props.index]);

const formatted = computed(() => {
  const c = component.value;
  if ("multiple" in c) {
    const digits = c.hide_digits ? 0 : c.digits || 0;
    return formatFixed(c.selected * c.multiple, digits) + c.append;
  }
  const digits = c.digits || 0;
  return formatFixed(c.selected, digits);
});

const update = () => {
  store.update();
};

const decrement = () => {
  const next = Number(
    (component.value.selected - component.value.step).toFixed(
      component.value.digits || 0,
    ),
  );
  if (next < component.value.min) return;
  component.value.selected = next;
  update();
};

const increment = () => {
  const next = Number(
    (component.value.selected + component.value.step).toFixed(
      component.value.digits || 0,
    ),
  );
  if (next > component.value.max) return;
  component.value.selected = next;
  update();
};

const startHold = (direction) => {
  direction === "up" ? increment() : decrement();
  stopHold();
  pressed.value = true;
  holdTimeout = setTimeout(() => {
    holdInterval = setInterval(() => {
      direction === "up" ? increment() : decrement();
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
  pressed.value = false;
};
</script>

<template>
  <div>
    <div class="flex items-center justify-between gap-4 text-white/50">
      <p class="truncate">{{ component.title }}</p>
      <p>{{ formatted }}</p>
    </div>
    <div class="flex items-stretch bg-from/50 rounded-md h-14">
      <button
        :class="[
          'w-12 flex items-center justify-center transition-opacity disabled:opacity-50 disabled:pointer-events-none',
          theme.grayscale ? 'text-white' : 'text-main',
        ]"
        :disabled="component.selected <= component.min"
        @mousedown="startHold('down')"
      >
        <ChevronLeft class="w-6 h-6" />
      </button>
      <div v-if="people" class="mr-1 text-main flex items-center">
        <Male class="size-5" />
      </div>
      <div class="flex-1 flex items-center justify-center px-2">
        <Slider
          ref="sliderRef"
          v-model="component.selected"
          :min="component.min"
          :max="component.max"
          :step="component.step"
          :digits="component.digits || 0"
          :centered="centered"
          @update="update"
          @up="increment"
          @down="decrement"
        />
      </div>
      <div v-if="people" class="ml-1 text-main flex items-center">
        <Female class="size-5" />
      </div>
      <button
        :class="[
          'w-12 flex items-center justify-center transition-opacity disabled:opacity-50 disabled:pointer-events-none',
          theme.grayscale ? 'text-white' : 'text-main',
        ]"
        :disabled="component.selected >= component.max"
        @mousedown="startHold('up')"
      >
        <ChevronRight class="w-6 h-6" />
      </button>
    </div>
  </div>
</template>
