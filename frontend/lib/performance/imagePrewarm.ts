const prewarmedSlugs = new Set<string>();
let avifSupportPromise: Promise<boolean> | null = null;

function checkAvifSupport(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (avifSupportPromise) return avifSupportPromise;

  avifSupportPromise = new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => resolve(img.width > 0 && img.height > 0);
    img.onerror = () => resolve(false);
    img.src =
      'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=';
  });

  return avifSupportPromise;
}

export function prewarmIndustryImage(slug: string): void {
  if (typeof window === 'undefined' || !slug) return;
  const isMobile = window.matchMedia('(max-width: 767px)').matches;
  const key = `${slug}:${isMobile ? 'mob' : 'desk'}`;
  if (prewarmedSlugs.has(key)) return;
  prewarmedSlugs.add(key);

  checkAvifSupport().then((supportsAvif) => {
    const ext = supportsAvif ? 'avif' : 'webp';
    const suffix = isMobile ? '-mob' : '';
    const img = new window.Image();
    img.decoding = 'async';
    img.src = `/images/industries/${slug}${suffix}.${ext}`;
  });
}
