import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_SECTION_SLOTS,
  resolveMediaUrl,
} from "../data/portfolioData.js";
import { MediaContext } from "./useMedia.js";

/**
 * Provides centrally managed photography records for all public sections
 * with automatic fallback to bundled defaults if the API is unavailable.
 */
export function MediaProvider({ children }) {
  const [sections, setSections] = useState(DEFAULT_SECTION_SLOTS);
  const [gallery, setGallery] = useState(DEFAULT_GALLERY_ITEMS);
  const [loading, setLoading] = useState(true);

  const refreshMedia = useCallback(async () => {
    try {
      const response = await fetch("/api/media", { cache: "no-store" });
      if (!response.ok) return;
      const data = await response.json();
      if (data?.ok) {
        if (Array.isArray(data.sections) && data.sections.length > 0) {
          setSections(data.sections);
        }
        if (Array.isArray(data.gallery)) {
          setGallery(data.gallery);
        }
      }
    } catch {
      // Keep bundled defaults as fallback when API server is offline or static-only.
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMedia();
  }, [refreshMedia]);

  const sectionMap = useMemo(() => {
    const map = new Map();
    for (const item of DEFAULT_SECTION_SLOTS) {
      map.set(item.id, item);
    }
    for (const item of sections) {
      map.set(item.id, item);
    }
    return map;
  }, [sections]);

  const getSlot = useCallback(
    (id) => {
      const slot = sectionMap.get(id);
      if (!slot) {
        return { id, url: "", title: "", description: "", status: "published" };
      }
      const fallbackUrl = resolveMediaUrl(slot.defaultUrl || "");
      const resolvedUrl = resolveMediaUrl(slot.url || "");
      return {
        ...slot,
        url: resolvedUrl,
        fallbackUrl,
      };
    },
    [sectionMap]
  );

  const getSectionSlots = useCallback(
    (sectionName) => {
      return Array.from(sectionMap.values())
        .filter((item) => item.section === sectionName && item.status === "published")
        .sort((a, b) => (a.order || 0) - (b.order || 0))
        .map((slot) => ({
          ...slot,
          url: resolveMediaUrl(slot.url || ""),
          fallbackUrl: resolveMediaUrl(slot.defaultUrl || ""),
        }));
    },
    [sectionMap]
  );

  const resolvedGallery = useMemo(() => {
    return [...gallery]
      .filter((item) => item.status === "published")
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map((item) => ({
        ...item,
        src: resolveMediaUrl(item.url),
        fallbackSrc: resolveMediaUrl(item.defaultUrl || "photos/Wedding.jpg"),
      }));
  }, [gallery]);

  const value = useMemo(
    () => ({
      loading,
      sections,
      gallery: resolvedGallery,
      getSlot,
      getSectionSlots,
      refreshMedia,
    }),
    [loading, sections, resolvedGallery, getSlot, getSectionSlots, refreshMedia]
  );

  return <MediaContext.Provider value={value}>{children}</MediaContext.Provider>;
}
