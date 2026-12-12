import { useEffect } from "react";

import GestureHandling from "leaflet-gesture-handling";
import { useTranslation } from "react-i18next";
import { useMap } from "react-leaflet";

export default function ZoomGestureHandling() {
  const map = useMap();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    map.addHandler("gestureHandling", GestureHandling);

    // @ts-expect-error typescript does not see the additional options here
    map.options.gestureHandlingOptions = {
      text: {
        touch: t("area.map.touch"),
        scroll: t("area.map.scroll"),
        scrollMac: t("area.map.scrollMac"),
      },
    };

    // @ts-expect-error typescript does not see additional handler here
    map.gestureHandling.enable();

    const container = map.getContainer();

    container.setAttribute(
      "data-gesture-handling-touch-content",
      t("area.map.touch"),
    );
    container.setAttribute(
      "data-gesture-handling-scroll-content",
      navigator.platform.toUpperCase().includes("MAC")
        ? t("area.map.scrollMac")
        : t("area.map.scroll"),
    );

    const zoomInButton = container.querySelector(".leaflet-control-zoom-in");
    const zoomOutButton = container.querySelector(".leaflet-control-zoom-out");

    zoomInButton?.setAttribute("title", t("area.map.zoomIn"));
    zoomInButton?.setAttribute("aria-label", t("area.map.zoomIn"));
    zoomOutButton?.setAttribute("title", t("area.map.zoomOut"));
    zoomOutButton?.setAttribute("aria-label", t("area.map.zoomOut"));
  }, [map, t, i18n.resolvedLanguage]);

  return null;
}
