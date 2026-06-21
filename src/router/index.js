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
  { path: "/", name: "Genetics", component: Genetics },
  { path: "/Skin", name: "Skin", component: Skin },
  { path: "/Eyes", name: "Eyes", component: Eyes },
  { path: "/Nose", name: "Nose", component: Nose },
  { path: "/FaceShape", name: "FaceShape", component: FaceShape },
  {
    path: "/FacialProportions",
    name: "FacialProportions",
    component: FacialProportions,
  },
  { path: "/SkinDetails", name: "SkinDetails", component: SkinDetails },
  { path: "/Style", name: "Style", component: Style },
  { path: "/BodyHair", name: "BodyHair", component: BodyHair },
  { path: "/Hair", name: "Hair", component: Hair },
  { path: "/Beard", name: "Beard", component: Beard },
  { path: "/Makeup", name: "Makeup", component: Makeup },
  { path: "/Blush", name: "Blush", component: Blush },
  { path: "/Lipstick", name: "Lipstick", component: Lipstick },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
