<script setup>
import { computed, ref, useTemplateRef, watch, nextTick } from "vue";
import {
  useEventListener,
  useFocus,
  useMouseInElement,
  useVModel,
} from "@vueuse/core";
import { useKeyboard } from "@composables/useKeyboard";
import { theme } from "@stores/theme";

const props = defineProps({
  centered: { type: Boolean },
  min: { default: 0 },
  max: { default: 100 },
  step: { default: 1 },
  digits: { default: 0 },
  modelValue: {},
  disabled: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue", "update", "up", "down"]);

const scrubber = ref(null);
const pressed = ref(false);
const rawValue = ref(0);

useEventListener("mouseup", () => {
  const wasPressed = pressed.value;
  pressed.value = false;
  if (wasPressed) nextTick(() => target.value?.focus?.());
});

const target = useTemplateRef("target");
const { focused } = useFocus(target);

useKeyboard("ArrowRight", () => {
  if (focused.value) emit("up");
});
useKeyboard("ArrowLeft", () => {
  if (focused.value) emit("down");
});

const model = useVModel(props, "modelValue", emit);
const { elementX, elementWidth } = useMouseInElement(scrubber);

const percent = computed(
  () => ((model.value - props.min) / (props.max - props.min)) * 100,
);

defineExpose({
  focus: () => {
    target.value?.focus?.();
  },
  stopScrubbing: () => {
    pressed.value = false;
  },
});

watch([pressed, elementX], () => {
  if (props.disabled) return;
  const ratio = Math.max(0, Math.min(1, elementX.value / elementWidth.value));
  rawValue.value = props.min + ratio * (props.max - props.min);
  const snapped =
    Math.round((rawValue.value - props.min) / props.step) * props.step +
    props.min;
  if (pressed.value) {
    const current = model.value;
    const next = parseFloat(
      Math.max(props.min, Math.min(props.max, snapped)).toFixed(props.digits),
    );
    if (current !== next) {
      model.value = next;
      emit("update");
    }
  }
});
</script>

<template>
  <div
    ref="scrubber"
    :class="[
      'relative w-full h-1.5 rounded select-none',
      { 'cursor-pointer': !disabled },
    ]"
    @mousedown="pressed = true"
  >
    <div
      :class="[
        'relative rounded-full h-full w-full',
        theme.grayscale ? 'bg-white/20' : 'bg-main/20',
      ]"
    >
      <div
        :class="[
          'absolute top-0 h-full rounded-full',
          theme.grayscale ? 'bg-white' : 'bg-main',
        ]"
        :style="{
          left: centered ? (percent >= 50 ? '50%' : `${percent}%`) : '0',
          width: centered
            ? percent >= 50
              ? `${percent - 50}%`
              : `${50 - percent}%`
            : `${percent}%`,
        }"
      />
      <button
        ref="target"
        :class="[
          'absolute top-1/2 -translate-y-1/2 -translate-x-1/2 size-4 rounded',
          theme.grayscale ? 'bg-white' : 'bg-main',
        ]"
        :style="{ left: `${percent}%` }"
      />
    </div>
  </div>
</template>
