export const dictionaries = {
  vi: () =>
    import('@/dictionaries/vi.json').then((module) => module.default),
  en: () =>
    import('@/dictionaries/en.json').then((module) => module.default),
};

export type Dictionary = Awaited<ReturnType<typeof dictionaries.vi>>;
