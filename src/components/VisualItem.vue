<script setup>
import { computed, ref, watch } from "vue";
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";

import Beard from "@icons/Beard.vue";
import Blush from "@icons/Blush.vue";
import BodyHair from "@icons/BodyHair.vue";
import Eye from "@icons/Eye.vue";
import Hair from "@icons/Hair.vue";
import Lipstick from "@icons/Lipstick.vue";
import Makeup from "@icons/Makeup.vue";

const props = defineProps({ index: { type: Number, required: true } });

const store = useSettingsStore();
const failedImages = ref(new Set());

const component = computed(() => store.components[props.index]);
const models = computed(() => {
  const min = Number(component.value?.min);
  const max = Number(component.value?.max);
  if (!Number.isFinite(min) || !Number.isFinite(max) || max < min) return [];
  return Array.from({ length: max - min + 1 }, (_, index) => min + index);
});

const icons = {
  eyes: Eye,
  eyebrows: Eye,
  hair: Hair,
  beard: Beard,
  bodyHair: BodyHair,
  blush: Blush,
  lipstick: Lipstick,
  makeup: Makeup,
};

const categoryIcon = computed(() => icons[component.value?.visualKey] || Hair);

const imageFor = (model) => {
  const item = component.value;
  if (!item) return null;

  const images = item.images;
  let source;
  if (Array.isArray(images)) source = images[model - item.min];
  else if (images && typeof images === "object") {
    source = images[model] ?? images[String(model)];
  }
  if (typeof source === "string") return source;

  const base = item.imageBase || `./images/${item.visualKey}`;
  return `${String(base).replace(/\/$/, "")}/${model}.webp`;
};

const isImageAvailable = (url) => url && !failedImages.value.has(url);

const markImageFailed = (url) => {
  if (!url) return;
  const next = new Set(failedImages.value);
  next.add(url);
  failedImages.value = next;
};

const select = (model) => {
  if (store.blocked || component.value?.selected === model) return;
  component.value.selected = model;
  store.update();
};

watch(
  () => [component.value?.images, component.value?.imageBase],
  () => (failedImages.value = new Set()),
);
</script>

<template>
  <section v-if="component" class="min-h-0 shrink-0 flex flex-col gap-2">
    <div class="flex items-end justify-between gap-4">
      <div>
        <p class="text-sm text-white/50">Modelo</p>
        <h2 class="text-lg font-semibold drop-shadow-light">
          {{ component.title }}
        </h2>
      </div>
      <p class="text-sm text-white/50">{{ models.length }} opções</p>
    </div>

    <div
      :class="[
        'grid h-[13rem] grid-cols-4 auto-rows-max gap-2 overflow-y-auto pr-2',
        theme.grayscale ? 'scrollbar-custom-grayscale' : 'scrollbar-custom',
      ]"
    >
      <button
        v-for="model in models"
        :key="model"
        :disabled="store.blocked"
        :aria-label="model === -1 ? 'Nenhum' : `${component.title} ${model}`"
        :aria-pressed="component.selected === model"
        :class="[
          'group relative aspect-square overflow-hidden rounded-md border bg-from/60 transition-all disabled:cursor-wait disabled:opacity-60',
          component.selected === model
            ? theme.grayscale
              ? 'border-white ring-2 ring-white'
              : 'border-main ring-2 ring-main'
            : 'border-white/10 hover:border-white/40',
        ]"
        @click="select(model)"
      >
        <img
          v-if="isImageAvailable(imageFor(model))"
          :src="imageFor(model)"
          :alt="model === -1 ? 'Nenhum' : `${component.title} ${model}`"
          class="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          @error="markImageFailed(imageFor(model))"
        />
        <div
          v-else
          class="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white/5 to-from/80"
        >
          <span v-if="model === -1" class="text-xs font-semibold text-white/40">
            Nenhum
          </span>
          <component
            :is="categoryIcon"
            v-else
            :class="[
              'size-8 opacity-30',
              theme.grayscale ? 'text-white' : 'text-main',
            ]"
          />
        </div>

        <div
          class="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/90 to-transparent"
        />
        <span class="absolute bottom-1 right-1.5 text-xs font-semibold">
          {{ model === -1 ? "—" : model }}
        </span>
        <span
          v-if="component.selected === model"
          :class="[
            'absolute left-1 top-1 size-4 rounded-full flex items-center justify-center text-[0.625rem] font-bold',
            theme.grayscale
              ? 'bg-white text-from'
              : 'bg-main text-mainText',
          ]"
        >
          ✓
        </span>
      </button>
    </div>
  </section>
</template>
