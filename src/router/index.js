import { createRouter, createWebHashHistory } from "vue-router";

import Genetics from "@views/Genetics.vue";
import Skin from "@views/Skin.vue";
import Eyes from "@views/Eyes.vue";
import Nose from "@views/Nose.vue";
import FaceShape from "@views/FaceShape.vue";
import FacialProportions from "@views/FacialProportions.vue";
import SkinDetails from "@views/SkinDetails.vue";
import Style from "@views/Style.vue";
import BodyHair from "@views/BodyHair.vue";
import Hair from "@views/Hair.vue";
import Beard from "@views/Beard.vue";
import Makeup from "@views/Makeup.vue";
import Blush from "@views/Blush.vue";
import Lipstick from "@views/Lipstick.vue";

const routes = [
  { path: "/", name: "Genetics", component: Genetics, meta: { title: "Genética" } },
  { path: "/Skin", name: "Skin", component: Skin, meta: { title: "Pele" } },
  { path: "/Eyes", name: "Eyes", component: Eyes, meta: { title: "Olhar" } },
  { path: "/Nose", name: "Nose", component: Nose, meta: { title: "Nariz" } },
  { path: "/FaceShape", name: "FaceShape", component: FaceShape, meta: { title: "Formato do Rosto" } },
  {
    path: "/FacialProportions",
    name: "FacialProportions",
    component: FacialProportions,
    meta: { title: "Proporções Faciais" },
  },
  { path: "/SkinDetails", name: "SkinDetails", component: SkinDetails, meta: { title: "Marcas da Pele" } },
  { path: "/Style", name: "Style", component: Style, meta: { title: "Estilo" } },
  { path: "/BodyHair", name: "BodyHair", component: BodyHair, meta: { title: "Pelo Corporal" } },
  { path: "/Hair", name: "Hair", component: Hair, meta: { title: "Cabelo" } },
  { path: "/Beard", name: "Beard", component: Beard, meta: { title: "Barba" } },
  { path: "/Makeup", name: "Makeup", component: Makeup, meta: { title: "Maquiagem" } },
  { path: "/Blush", name: "Blush", component: Blush, meta: { title: "Blush" } },
  { path: "/Lipstick", name: "Lipstick", component: Lipstick, meta: { title: "Batom" } },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
