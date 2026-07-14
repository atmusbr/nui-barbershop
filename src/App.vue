<script setup>
import { ref, watch, onMounted, nextTick } from "vue";
import { useRouter } from "vue-router";
import registerTheme from "@utils/registerTheme";
import fetchNui from "@utils/fetchNui";
import formatMinutes from "@utils/formatMinutes";
import { formatNumber } from "@utils/formatNumber";
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";
import { notify } from "@stores/notifications";
import { useNuiEvent } from "@composables/useNuiEvent";
import { useKeyboard } from "@composables/useKeyboard";

// Componentes
import Toasts from "@components/Toasts.vue";
import Dialog from "@components/Dialog.vue";
import Textarea from "@components/Textarea.vue";
import Field from "@components/Field.vue";
import ButtonCamera from "@components/ButtonCamera.vue";
import KeyCap from "@components/KeyCap.vue";

// Ícones
import Beard from "@icons/Beard.vue";
import Blush from "@icons/Blush.vue";
import BodyHair from "@icons/BodyHair.vue";
import CircleCheck from "@icons/CircleCheck.vue";
import Copy from "@icons/Copy.vue";
import Exit from "@icons/Exit.vue";
import Export from "@icons/Export.vue";
import Eye from "@icons/Eye.vue";
import FaceShape from "@icons/FaceShape.vue";
import FacialProportions from "@icons/FacialProportions.vue";
import Genetics from "@icons/Genetics.vue";
import Hair from "@icons/Hair.vue";
import Import from "@icons/Import.vue";
import Lipstick from "@icons/Lipstick.vue";
import Scribble from "@icons/Scribble.vue";
import Makeup from "@icons/Makeup.vue";
import Money from "@icons/Money.vue";
import Nose from "@icons/Nose.vue";
import Rotate from "@icons/Rotate.vue";
import Skin from "@icons/Skin.vue";
import SkinDetails from "@icons/SkinDetails.vue";
import Spinner from "@icons/Spinner.vue";
import Style from "@icons/Style.vue";

const router = useRouter();
const store = useSettingsStore();

const copied = ref(false);
const importText = ref("");
const showImportDialog = ref(false);
const showExportDialog = ref(false);
const importInputRef = ref(null);
const purchaseMode = ref(null);
const importing = ref(false);
const exporting = ref(false);
const purchasing = ref(false);
const showPurchase = ref(false);

const setPurchase = (show, mode) => {
  if (show) purchasing.value = false;
  purchaseMode.value = mode || null;
  showPurchase.value = show;
};

const toggleImport = (show) => {
  if (show) {
    if (importing.value) return;
    importing.value = true;
    fetchNui("GetImportExport", { Mode: "Import" })
      .then((ok) => {
        if (ok) {
          importText.value = "";
          showImportDialog.value = true;
          setTimeout(() => {
            importInputRef.value?.focus?.();
          }, 100);
        } else {
          setPurchase(true, "Import");
        }
      })
      .finally(() => (importing.value = false));
    return;
  }
  showImportDialog.value = show;
};

const confirmImport = () => {
  importing.value = true;
  try {
    const parsed = JSON.parse(importText.value);
    if (!Array.isArray(parsed)) {
      notify({
        type: "amarelo",
        title: "Atenção",
        text: "Os dados importados não estão no formato correto.",
      });
      importing.value = false;
      return;
    }
    if (parsed.length !== store.components.length) {
      notify({
        type: "amarelo",
        title: "Atenção",
        text: `Os dados importados devem ter ${store.components.length} elementos.`,
      });
      importing.value = false;
      return;
    }
    parsed.forEach((value, i) => {
      const c = store.components[i];
      if (!c) return;
      if (
        "min" in c &&
        "max" in c &&
        c.min !== undefined &&
        c.max !== undefined
      ) {
        if (value < c.min) c.selected = c.min;
        else if (value > c.max) c.selected = c.max;
        else c.selected = value;
      } else {
        c.selected = value;
      }
    });
    store.update();
    notify({
      type: "verde",
      title: "Sucesso",
      text: "Dados importados com sucesso.",
    });
    setTimeout(() => {
      importing.value = false;
      showImportDialog.value = false;
      importText.value = "";
    }, 500);
  } catch (err) {
    notify({
      type: "amarelo",
      title: "Atenção",
      text: "Erro ao importar os dados. Verifique o formato.",
    });
    importing.value = false;
  }
};

const toggleExport = (show) => {
  if (show) {
    if (exporting.value) return;
    exporting.value = true;
    fetchNui("GetImportExport", { Mode: "Export" })
      .then((ok) => {
        if (ok) showExportDialog.value = true;
        else setPurchase(true, "Export");
      })
      .finally(() => (exporting.value = false));
    return;
  }
  showExportDialog.value = show;
};

const confirmPurchase = () => {
  if (!purchasing.value && purchaseMode.value) {
    purchasing.value = true;
    fetchNui("Purchase", { Mode: purchaseMode.value })
      .then((ok) => {
        if (ok) {
          purchaseMode.value === "Import"
            ? toggleImport(true)
            : toggleExport(true);
        }
      })
      .finally(() => setPurchase(false));
  }
};

const copyExport = () => {
  if (copied.value) return;
  try {
    const el = document.createElement("textarea");
    document.body.appendChild(el);
    el.style.position = "fixed";
    el.style.left = "-999999px";
    el.style.top = "-999999px";
    el.style.opacity = "0";
    el.value = JSON.stringify(store.data);
    el.select();
    el.setSelectionRange(0, 99999);
    if (document.execCommand("copy")) {
      copied.value = true;
      setTimeout(() => {
        copied.value = false;
      }, 1500);
    }
    document.body.removeChild(el);
  } catch (err) {}
};

const setLeaving = (value) => {
  store.leaving = value;
};

const confirmLeave = () => {
  store.cancel();
};

watch(
  () => store.display,
  () => {
    store.camera = null;
    toggleImport(false);
    toggleExport(false);
    setPurchase(false);
    setLeaving(false);
  },
);

useNuiEvent("Open", async (payload) => {
  const { Current, MaxHair, Creation, Config } = payload;
  store.importData.Price = Config.Import.Price;
  store.importData.Minutes = Config.Import.Minutes;
  store.exportData.Price = Config.Export.Price;
  store.exportData.Minutes = Config.Export.Minutes;
  if (Current.length > 0) {
    for (let [i, value] of Current.entries()) {
      const c = store.components[i];
      if (!c) continue;
      if ("max" in c) value = Math.min(Math.max(value, c.min), c.max);
      c.selected = value;
    }
  }
  store.creation = Creation;
  store.current = Current;
  const hairComponent = store.components[9];
  if (hairComponent && "max" in hairComponent) hairComponent.max = MaxHair;
  const visualImages = payload.Images ?? Config?.Images ?? {};
  const visualImageBase = payload.ImageBase ?? Config?.ImageBase ?? {};
  for (const component of store.components) {
    if (!component.visualKey) continue;
    component.images = visualImages[component.visualKey] ?? null;
    component.imageBase =
      typeof visualImageBase === "string"
        ? `${visualImageBase.replace(/\/$/, "")}/${component.visualKey}`
        : (visualImageBase[component.visualKey] ?? null);
  }
  store.isRouterReady = false;
  store.display = true;
  await nextTick();
  store.creation
    ? await router.push({ name: "Genetics" })
    : await router.push({ name: "Eyes" });
  await router.isReady();
  store.isRouterReady = true;
});

useNuiEvent("Close", () => {
  store.display = false;
  store.isRouterReady = false;
});

useKeyboard("a", () => {
  if (store.display) store.rotate("Left");
});
useKeyboard("d", () => {
  if (store.display) store.rotate("Right");
});
useKeyboard("Escape", () => {
  if (store.display) store.tryCancel();
});

onMounted(() => {
  registerTheme({
    main: {
      rgb: true,
      fromTo: true,
      hover: true,
      grayscaleCheck: true,
      default: "#5865f2",
    },
    mainText: { rgb: true, default: "#ffffff" },
    shadow: { variable: "shadow", default: true },
    eyeColorAtBarbershop: { variable: "eyeColorAtBarbershop", default: true },
    "accept-letter": { rgb: true, default: "#dcffe9" },
    "accept-background": { rgb: true, hover: true, default: "#3fa466" },
    "reject-letter": { rgb: true, default: "#ffe8e8" },
    "reject-background": { rgb: true, hover: true, default: "#ad4443" },
  });
});
</script>

<template>
  <div class="size-full flex items-center justify-center">
    <Transition name="fade">
      <div
        v-if="store.display && theme.shadow"
        class="absolute z-0 top-0 left-0 size-full bg-default pointer-events-none"
      >
        <div class="opacity-50">
          <div
            :class="[
              'absolute -top-[34.5rem] -left-[30rem] w-[60rem] h-[60rem] opacity-40',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          />
          <div
            :class="[
              'absolute -top-[17.5rem] -left-[15.5rem] w-[60rem] h-[60rem] opacity-20',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          />
          <Scribble
            :class="[
              'absolute -bottom-[14.5rem] -right-[12rem] w-[50rem] h-[50rem] opacity-5',
              theme.grayscale ? 'text-white' : 'text-main',
            ]"
          />
          <div
            :class="[
              'absolute -bottom-[15rem] -right-[8.25rem] w-[46rem] h-[45rem] opacity-40',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          />
          <Scribble
            :class="[
              'absolute -bottom-[12.5rem] -right-[5.75rem] w-[36rem] h-[35rem]',
              theme.grayscale ? 'text-white opacity-50' : 'text-main',
            ]"
          />
          <div
            :class="[
              'absolute -bottom-[20.5rem] -right-[17.5rem] w-[60rem] h-[60rem] opacity-20',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          />
        </div>
      </div>
    </Transition>

    <Transition name="fade-down">
      <div
        v-if="store.display"
        class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <div class="relative flex items-center gap-4">
          <button
            v-if="store.creation"
            v-tooltip="'Importar'"
            :class="[
              'rounded-md p-4 transition-colors font-medium',
              theme.grayscale
                ? 'bg-white text-from hover:bg-neutral-300'
                : 'bg-main text-mainText hover:bg-mainHover',
            ]"
            @click="toggleImport(true)"
          >
            <component
              :is="importing ? Spinner : Import"
              class="size-5 min-w-5"
            />
          </button>
          <button
            v-if="!store.creation"
            class="w-40 rounded-md p-4 transition-colors font-medium text-reject-letter bg-reject-background hover:bg-reject-backgroundHover"
            @click="store.tryCancel"
          >
            Cancelar
          </button>
          <button
            :class="[
              'w-40 rounded-md p-4 transition-all font-medium text-accept-letter bg-accept-background hover:bg-accept-backgroundHover disabled:hover:bg-accept-background disabled:cursor-not-allowed disabled:opacity-50',
              { 'col-span-2': store.creation },
            ]"
            @click="store.save"
          >
            Salvar
          </button>
          <button
            v-if="store.creation"
            v-tooltip="'Exportar'"
            :class="[
              'rounded-md p-4 transition-all font-medium',
              theme.grayscale
                ? 'bg-white text-from hover:bg-neutral-300'
                : 'bg-main text-mainText hover:bg-mainHover',
            ]"
            @click="toggleExport(true)"
          >
            <component
              :is="exporting ? Spinner : Export"
              class="size-5 min-w-5"
            />
          </button>
        </div>
      </div>
    </Transition>

    <Transition name="fade-right">
      <div
        v-if="store.display"
        class="absolute top-1/2 -translate-y-1/2 right-16 py-16 z-50 w-[28rem] h-full"
      >
        <div class="h-full relative">
          <router-view v-slot="{ Component }">
            <Transition name="fade-right">
              <component
                :is="Component"
                :class="[
                  'absolute top-1/2 -translate-y-1/2 left-0 w-full max-h-full flex flex-col items-stretch gap-6 overflow-hidden overflow-y-auto pr-4',
                  theme.grayscale
                    ? 'scrollbar-custom-grayscale'
                    : 'scrollbar-custom',
                ]"
              />
            </Transition>
          </router-view>
        </div>
      </div>
    </Transition>

    <Transition name="fade-left">
      <div
        v-if="store.display"
        class="absolute top-1/2 -translate-y-1/2 left-16 py-16 z-50 w-96 flex flex-col items-start gap-6"
      >
        <template v-if="store.creation">
          <ButtonCamera title="Genética" to="Genetics" :icon="Genetics" />
          <ButtonCamera title="Pele" to="Skin" :icon="Skin" />
        </template>
        <ButtonCamera title="Olhar" to="Eyes" :icon="Eye" />
        <template v-if="store.creation">
          <ButtonCamera title="Nariz" to="Nose" :icon="Nose" />
          <ButtonCamera
            title="Formato do Rosto"
            to="FaceShape"
            :icon="FaceShape"
          />
          <ButtonCamera
            title="Proporções Faciais"
            to="FacialProportions"
            :icon="FacialProportions"
          />
          <ButtonCamera
            title="Marcas da Pele"
            to="SkinDetails"
            :icon="SkinDetails"
          />
          <ButtonCamera title="Estilo" to="Style" :icon="Style" />
        </template>
        <template v-else>
          <ButtonCamera title="Cabelo" to="Hair" :icon="Hair" />
          <ButtonCamera title="Barba" to="Beard" :icon="Beard" />
          <ButtonCamera title="Pelo Corporal" to="BodyHair" :icon="BodyHair" />
          <ButtonCamera title="Batom" to="Lipstick" :icon="Lipstick" />
          <ButtonCamera title="Blush" to="Blush" :icon="Blush" />
          <ButtonCamera title="Maquiagem" to="Makeup" :icon="Makeup" />
        </template>
      </div>
    </Transition>

    <Transition name="fade-left">
      <div
        v-if="store.display"
        class="absolute bottom-10 left-16 z-50 flex flex-col items-start gap-2"
      >
        <div class="w-full flex items-center gap-2">
          <KeyCap>A</KeyCap>
          <div class="flex-1 flex items-center justify-center">
            <Rotate class="size-5 rotate-[35deg]" />
          </div>
          <KeyCap>D</KeyCap>
        </div>
        <p class="drop-shadow-light text-sm tracking-[0.2em]">ROTACIONAR</p>
      </div>
    </Transition>

    <Toasts />

    <Dialog
      :show="!(!showPurchase || !purchaseMode)"
      :title="purchaseMode === 'Import' ? 'Importar' : 'Exportar'"
      confirm-text="Confirmar"
      :icon="purchaseMode === 'Import' ? Import : Export"
      :loading="purchasing"
      @close="setPurchase(false)"
      @confirm="confirmPurchase"
    >
      <p class="text-white/50 text-center">
        Deseja realmente pagar
        <span class="font-bold text-white">
          <Money class="inline-block mb-1 size-4 min-w-4" />
          {{
            formatNumber(
              0 |
                (purchaseMode === "Import"
                  ? store.importData
                  : store.exportData
                ).Price,
            )
          }}</span
        >
        para desbloquear o
        <span class="font-bold text-white">{{
          purchaseMode === "Import" ? "importar" : "exportar"
        }}</span>
        por
        <span class="font-bold text-white">{{
          formatMinutes(
            (purchaseMode === "Import" ? store.importData : store.exportData)
              .Minutes,
          )
        }}</span
        >?
      </p>
    </Dialog>

    <Dialog
      :show="showImportDialog"
      title="Importar"
      confirm-text="Importar"
      :icon="Import"
      :loading="importing"
      @close="toggleImport(false)"
      @confirm="confirmImport"
    >
      <Textarea
        ref="importInputRef"
        v-model="importText"
        label="Dados"
        placeholder="Digite os dados para importar"
      />
    </Dialog>

    <Dialog
      :show="showExportDialog"
      title="Exportar"
      confirm-text="Fechar"
      :icon="Export"
      :loading="false"
      @close="toggleExport(false)"
      @confirm="toggleExport(false)"
    >
      <Field class="relative">
        <label
          class="absolute top-3 left-5 text-white/50 text-xs pointer-events-none"
          >Dados</label
        >
        <div class="flex items-center gap-3 pt-7 pb-3 px-5">
          <p class="flex-1 overflow-hidden break-words">
            {{ JSON.stringify(store.data) }}
          </p>
          <button
            v-tooltip="copied ? 'Copiado' : 'Copiar'"
            :disabled="copied"
            @click="copyExport"
          >
            <component
              :is="copied ? CircleCheck : Copy"
              :class="[
                'size-5 transition-colors',
                copied ? 'text-green-500' : 'text-white/50 hover:text-white',
              ]"
            />
          </button>
        </div>
      </Field>
    </Dialog>

    <Dialog
      :show="store.leaving"
      title="Sair"
      :icon="Exit"
      confirm-text="Sair"
      :loading="false"
      @close="setLeaving(false)"
      @confirm="confirmLeave"
    >
      <p class="text-white/50 text-center">
        Você realmente deseja sair sem salvar as modificações?
      </p>
    </Dialog>
  </div>
</template>
