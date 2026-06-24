<script setup>
import { ref } from "vue";
import { theme } from "@stores/theme";

// Componentes
import Field from "@components/Field.vue";

const props = defineProps({
  label: {},
  modelValue: {},
  placeholder: {},
  disabled: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue"]);
const textareaRef = ref(null);

function onInput(event) {
  emit("update:modelValue", event.target.value);
}

defineExpose({
  focus() {
    textareaRef.value?.focus?.();
  },
});
</script>

<template>
  <Field
    :class="[
      'relative transition',
      theme.grayscale ? 'focus-within:ring-white' : 'focus-within:ring-main',
    ]"
  >
    <label
      class="absolute top-3 left-5 text-white/50 text-xs pointer-events-none"
      >{{ label }}</label
    >
    <textarea
      ref="textareaRef"
      class="w-full mt-7 pb-3 px-5 bg-transparent placeholder:text-white/50 resize-none"
      rows="3"
      :placeholder="placeholder"
      :disabled="disabled"
      :value="modelValue"
      @input="onInput"
    />
  </Field>
</template>
