import { useEffect, useState } from "react";
import { images } from "../assets/images.js";
import { gallery } from "../data/schoolData.js";
import {
  cloudinaryEnabled,
  fetchTagList,
  imageUrl,
  titleFrom,
  videoPosterUrl,
  videoUrl,
  youtubeId,
} from "../lib/cloudinary.js";

/**
 * Normalised gallery item:
 * { key, type: 'image'|'video'|'youtube', category, title, alt, src, full, poster, videoSrc, youtubeId, ratio, createdAt }
 */

function builtinItems() {
  return gallery.items.map((g) => ({
    key: `local-${g.image}-${g.title}`,
    type: "image",
    category: g.category,
    title: g.title,
    alt: g.alt,
    src: images[g.image],
    full: images[g.image],
    ratio: g.ratio,
    createdAt: 0,
  }));
}

function youtubeItems() {
  return (gallery.youtubeVideos || [])
    .map((v, i) => {
      const id = youtubeId(v.url);
      if (!id) return null;
      return {
        key: `yt-${id}-${i}`,
        type: "youtube",
        category: v.category || "Videos",
        title: v.title || "School video",
        alt: v.title || "School video",
        src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        poster: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        youtubeId: id,
        ratio: 16 / 9,
        createdAt: Number.MAX_SAFE_INTEGER - i, // keep listed order, before built-ins
      };
    })
    .filter(Boolean);
}

/**
 * Usual spellings of a tab name, e.g. "Sports Day" →
 * "Sports Day", "sports day", "sports-day".
 */
const slug = (label) =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
function autoTags(label) {
  return [label, label.toLowerCase(), slug(label)];
}

/**
 * [category, tag, withVideos] entries: automatic spellings of every tab + extra tags from cloudTags.
 * Videos are looked up only for the simple tag (e.g. "sports-day") and the extra tags,
 * which keeps the number of requests low.
 */
function tagEntries() {
  const byCategory = new Map();
  const add = (category, tag, video) => {
    if (!tag) return;
    if (!byCategory.has(category)) byCategory.set(category, new Map());
    const m = byCategory.get(category);
    m.set(tag, m.get(tag) || video);
  };
  for (const c of gallery.categories || []) {
    if (c === "All" || c === "Videos") continue;
    autoTags(c).forEach((t) => add(c, t, t === slug(c)));
  }
  for (const [c, tags] of Object.entries(gallery.cloudTags || {})) {
    (Array.isArray(tags) ? tags : [tags]).forEach((t) => add(c, t, true));
  }
  // A tag belongs to the first tab that claims it
  const seen = new Set();
  const out = [];
  for (const [c, tags] of byCategory) {
    for (const [t, video] of tags) {
      if (seen.has(t)) continue;
      seen.add(t);
      out.push([c, t, video]);
    }
  }
  return out;
}

/** Runs async jobs with at most `limit` at a time. */
async function runLimited(jobs, limit = 12) {
  const results = new Array(jobs.length);
  let next = 0;
  async function worker() {
    while (next < jobs.length) {
      const i = next++;
      results[i] = await jobs[i]();
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(limit, jobs.length) }, worker),
  );
  return results;
}

const CACHE_KEY = "fz-gallery-cloud-v2";
const CACHE_MS = 10 * 60 * 1000; // re-check Cloudinary every 10 minutes per visitor

async function cloudItems(signal) {
  if (!cloudinaryEnabled) return [];
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
    if (cached && Date.now() - cached.t < CACHE_MS) return cached.items;
  } catch {
    /* storage unavailable */
  }
  const jobs = [];
  for (const [category, tag, withVideos] of tagEntries()) {
    jobs.push(() =>
      fetchTagList("image", tag, signal).then((r) =>
        r.map((x) => ({ ...x, _type: "image", _category: category })),
      ),
    );
    if (withVideos)
      jobs.push(() =>
        fetchTagList("video", tag, signal).then((r) =>
          r.map((x) => ({ ...x, _type: "video", _category: category })),
        ),
      );
  }
  const lists = await runLimited(jobs);
  const seen = new Set();
  const out = [];
  for (const r of lists.flat()) {
    const id = `${r._type}:${r.public_id}`;
    if (seen.has(id)) continue; // same file tagged twice → show once
    seen.add(id);
    const title = titleFrom(r, r._category);
    const ratio =
      r.width && r.height
        ? r.width / r.height
        : r._type === "video"
          ? 16 / 9
          : 4 / 3;
    const createdAt = Date.parse(r.created_at) || 0;
    if (r._type === "image") {
      out.push({
        key: `cld-img-${r.public_id}`,
        type: "image",
        category: r._category,
        title,
        alt: `${title} — Fazeelah School`,
        src: imageUrl(r.public_id, r.format, 900),
        full: imageUrl(r.public_id, r.format, 1800),
        ratio,
        createdAt,
      });
    } else {
      out.push({
        key: `cld-vid-${r.public_id}`,
        type: "video",
        category: r._category,
        title,
        alt: `${title} — video`,
        src: videoPosterUrl(r.public_id, 900),
        poster: videoPosterUrl(r.public_id, 1600),
        videoSrc: videoUrl(r.public_id),
        ratio,
        createdAt,
      });
    }
  }
  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ t: Date.now(), items: out }),
    );
  } catch {
    /* ignore */
  }
  return out;
}

/**
 * Gallery items by source:
 *  - 'builtin' → the fixed photos that ship with the website (Home page)
 *  - 'cloud'   → admin uploads from Cloudinary (newest first) + YouTube links (Gallery page)
 */
export default function useGalleryItems(source = "cloud") {
  const isCloud = source === "cloud";
  const [state, setState] = useState(() =>
    isCloud
      ? { items: youtubeItems(), loading: cloudinaryEnabled }
      : { items: builtinItems(), loading: false },
  );

  useEffect(() => {
    if (!isCloud || !cloudinaryEnabled) return undefined;
    const ctrl = new AbortController();
    cloudItems(ctrl.signal)
      .then((cloud) => {
        cloud.sort((a, b) => b.createdAt - a.createdAt);
        setState({ items: [...cloud, ...youtubeItems()], loading: false });
      })
      .catch(() => setState((s) => ({ ...s, loading: false })));
    return () => ctrl.abort();
  }, [isCloud]);

  return state;
}
