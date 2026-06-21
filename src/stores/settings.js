import { defineStore } from "pinia";
import { ref, computed } from "vue";
import fetchNui from "@utils/fetchNui";

export const useSettingsStore = defineStore("settings", () => {
  const display = ref(false);
  const blocked = ref(false);
  const leaving = ref(false);
  const creation = ref(false);
  const importData = ref({ Price: 0, Minutes: 0 });
  const exportData = ref({ Price: 0, Minutes: 0 });
  const camera = ref(null);
  const current = ref([]);
  const isRouterReady = ref(false);

  const components = ref([
            { title: "Pai", selected: 13 },
            { title: "Mãe", selected: 25 },
            {
              title: "Semelhança",
              selected: 0.5,
              min: 0,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Cor dos Olhos",
              selected: -1,
              min: -1,
              max: 31,
              step: 1,
              digits: 0,
            },
            {
              title: "Tom da Pele",
              selected: 0.5,
              min: 0,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Aspecto",
              selected: -1,
              min: -1,
              max: 11,
              step: 1,
              digits: 0,
            },
            {
              title: "Manchas",
              selected: -1,
              min: -1,
              max: 23,
              step: 1,
              digits: 0,
            },
            {
              title: "Sardas",
              selected: -1,
              min: -1,
              max: 17,
              step: 1,
              digits: 0,
            },
            {
              title: "Rugas",
              selected: -1,
              min: -1,
              max: 14,
              step: 1,
              digits: 0,
            },
            {
              title: "Cabelo",
              selected: 0,
              min: 0,
              max: 30,
              step: 1,
              digits: 0,
            },
            { title: "Cor do Cabelo", selected: 0 },
            { title: "Reflexo do Cabelo", selected: 0 },
            {
              title: "Maquiagem",
              selected: -1,
              min: -1,
              max: 74,
              step: 1,
              digits: 0,
            },
            {
              title: "Intensidade da Maquiagem",
              selected: 0,
              min: 0,
              max: 1,
              step: 0.01,
              digits: 2,
              multiple: 100,
              hide_digits: true,
              append: "%",
            },
            {
              title: "Abertura dos Olhos",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Batom",
              selected: -1,
              min: -1,
              max: 9,
              step: 1,
              digits: 0,
            },
            {
              title: "Intensidade da Batom",
              selected: 0,
              min: 0,
              max: 1,
              step: 0.01,
              digits: 2,
              multiple: 100,
              hide_digits: true,
              append: "%",
            },
            { title: "Cor da Batom", selected: 0 },
            {
              title: "Sobrancelhas",
              selected: 0,
              min: 0,
              max: 33,
              step: 1,
              digits: 0,
            },
            {
              title: "Intensidade das Sobrancelhas",
              selected: 0,
              min: 0,
              max: 1,
              step: 0.01,
              digits: 2,
              multiple: 100,
              hide_digits: true,
              append: "%",
            },
            { title: "Cor das Sobrancelhas", selected: 0 },
            {
              title: "Barba",
              selected: -1,
              min: -1,
              max: 28,
              step: 1,
              digits: 0,
            },
            {
              title: "Intensidade da Barba",
              selected: 0,
              min: 0,
              max: 1,
              step: 0.01,
              digits: 2,
              multiple: 100,
              hide_digits: true,
              append: "%",
            },
            { title: "Cor da Barba", selected: 0 },
            {
              title: "Blush",
              selected: -1,
              min: -1,
              max: 6,
              step: 1,
              digits: 0,
            },
            {
              title: "Intensidade da Blush",
              selected: 0,
              min: 0,
              max: 1,
              step: 0.01,
              digits: 2,
              multiple: 100,
              hide_digits: true,
              append: "%",
            },
            { title: "Cor da Blush", selected: 0 },
            {
              title: "Largura do Nariz",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Altura do Nariz",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Comprimento do Nariz",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Curvatura do Nariz",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Ponta do Nariz",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Ponte nasal",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Profundidade das Sobrancelhas",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Tamanho da Bochecha",
              selected: -1,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Altura da Bochecha",
              selected: -1,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Altura da Mandíbula",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Largura do Queixo",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Forma do Queixo",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Comprimento do Queixo",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Posição do Queixo",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Espessura dos Lábios",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Tamanho do Pescoço",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Altura das Sobrancelhas",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Largura da Bochecha",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Largura da Mandíbula",
              selected: 0,
              min: -1,
              max: 1,
              step: 0.01,
              digits: 2,
            },
            {
              title: "Pelo Corporal",
              selected: -1,
              min: -1,
              max: 16,
              step: 1,
              digits: 0,
            },
            {
              title: "Intensidade do Pelo Corporal",
              selected: 0,
              min: 0,
              max: 1,
              step: 0.01,
              digits: 2,
              multiple: 100,
              hide_digits: true,
              append: "%",
            },
            { title: "Cor do Pelo Corporal", selected: 0 },
            { title: "Cor Primária da Maquiagem", selected: 0 },
            { title: "Cor Secundária da Maquiagem", selected: 0 },
            {
              title: "Danos solares",
              selected: -1,
              min: -1,
              max: 10,
              step: 1,
              digits: 0,
            },
            {
              title: "Cor do parentesco 1",
              selected: 0,
              min: 0,
              max: 45,
              step: 1,
              digits: 0,
            },
            {
              title: "Cor do parentesco 2",
              selected: 0,
              min: 0,
              max: 45,
              step: 1,
              digits: 0,
            },
            {
              title: "Manchas no corpo 1",
              selected: -1,
              min: -1,
              max: 11,
              step: 1,
              digits: 0,
            },
            {
              title: "Manchas no corpo 2",
              selected: -1,
              min: -1,
              max: 1,
              step: 1,
              digits: 0,
            },
          ]);

  const data = computed(() => {
    const result = [];
    for (const [i, c] of components.value.entries()) result[i] = c.selected;
    return result;
  });

  const cancel = () => {
    if (creation.value) return;
    fetchNui("Reset");
    display.value = false;
    leaving.value = false;
  };

  return {
    display,
    blocked,
    leaving,
    creation,
    importData,
    exportData,
    camera,
    current,
    components,
    isRouterReady,
    data,
    update: () => {
      fetchNui("Update", data.value);
    },
    save: () => {
      fetchNui("Save");
      display.value = false;
    },
    setCamera: (cam) => {
      if (isRouterReady.value && camera.value !== cam) {
        camera.value = cam;
        blocked.value = true;
        fetchNui("Camera", { Camera: cam }).finally(() => (blocked.value = false));
      }
    },
    rotate: (direction) => {
      fetchNui("Rotate", { Direction: direction });
    },
    cancel,
    tryCancel: () => {
      if (creation.value || leaving.value) return;
      if (JSON.stringify(current.value) !== JSON.stringify(data.value)) {
        leaving.value = true;
      } else {
        cancel();
      }
    },
  };
});
