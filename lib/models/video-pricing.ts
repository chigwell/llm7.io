export type VideoPriceValue = string | number;

export type VideoPriceTier = {
  resolution?: string;
  size?: string;
  quality?: string;
  sound?: boolean;
  billing_strategy?: "provider_quote";
  static_price_role?: "catalog_fallback";
  public_price_usd_per_second?: VideoPriceValue;
  [key: string]: unknown;
};

export type VideoRoutePrice = {
  request_type?: string;
  billing_strategy?: "provider_quote";
  static_price_role?: "catalog_fallback";
  public_price_usd_per_second?: VideoPriceValue;
  price_tiers_usd_per_second?: VideoPriceTier[];
};

/** Conditional price component: `when` lists the request parameters it applies to. */
export type VideoPriceComponent = {
  unit?: string;
  when?: Record<string, string | number | boolean | null | undefined>;
  public_price_usd?: VideoPriceValue;
  enabled?: boolean;
};

export type ConditionalVideoPricing = {
  components?: VideoPriceComponent[];
  defaults?: Record<string, unknown>;
  required_parameters?: string[];
  supported_seconds?: number[];
  resolution_values?: string[];
};

export type VideoPricing = {
  billing_strategy?: "provider_quote";
  static_price_role?: "catalog_fallback";
  route_prices_usd_per_second?: VideoRoutePrice[];
  video_pricing?: ConditionalVideoPricing | null;
};

export type ProviderQuoteModel = {
  pricing?: VideoPricing | null;
  capabilities?: { atlascloud_video?: boolean | null } | null;
};

export function isProviderQuoteModel(model: ProviderQuoteModel | null | undefined): boolean {
  return model?.pricing?.billing_strategy === "provider_quote" || model?.capabilities?.atlascloud_video === true;
}

export function isProviderQuotePricing(pricing: VideoPricing | null | undefined): boolean {
  return pricing?.billing_strategy === "provider_quote";
}

export type ProviderQuoteTypical = {
  priceUsd: string;
  seconds: number;
  resolution: string;
  requestType: "image-to-video";
};

const PROVIDER_QUOTE_TYPICALS: Record<string, ProviderQuoteTypical> = {
  "seedance-2.0-mini": {
    priceUsd: "0.85",
    seconds: 10,
    resolution: "720p",
    requestType: "image-to-video",
  },
  "seedance-2.0-fast": {
    priceUsd: "1.55",
    seconds: 10,
    resolution: "720p",
    requestType: "image-to-video",
  },
};

export function providerQuoteTypical(modelId: string | null | undefined): ProviderQuoteTypical | null {
  const normalized = String(modelId ?? "")
    .trim()
    .toLowerCase()
    .replace(/[._/]+/g, "-");
  const isObservedRoute = !normalized.includes("-to-video") || normalized.includes("image-to-video");

  if (!isObservedRoute) return null;
  if (normalized.includes("seedance-2-0-mini")) return PROVIDER_QUOTE_TYPICALS["seedance-2.0-mini"];
  if (normalized.includes("seedance-2-0-fast")) return PROVIDER_QUOTE_TYPICALS["seedance-2.0-fast"];
  return null;
}

export function providerQuotePriceLabel(modelId: string | null | undefined): string {
  const typical = providerQuoteTypical(modelId);
  return typical
    ? `Typically from $${typical.priceUsd} for ${typical.seconds}s (${typical.resolution})`
    : "Dynamic per-request quote";
}

export type VideoPriceOption = {
  label: string;
  price: string;
};

type FlatVideoRate = {
  requestLabel?: string;
  resolution?: string;
  features: string[];
  price: string;
};

const NON_FEATURE_KEYS = new Set([
  "public_price_usd_per_second",
  "resolution",
  "size",
  "quality",
  "sound",
]);

function priceValue(value: unknown): string | null {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) return String(value);
  if (typeof value === "string" && /^(?:0|[1-9]\d*)(?:\.\d+)?$/.test(value)) return value;
  return null;
}

function words(value: string): string {
  return value
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function requestLabel(requestType?: string): string {
  const source = requestType?.toLowerCase().replace(/-to-video$/, "");
  if (source === "text") return "Text prompt";
  if (source === "image") return "Image reference";
  if (source === "video") return "Video reference";
  if (source === "audio") return "Audio reference";
  if (source === "reference") return "Reference media";
  return source ? words(source) : "Video generation";
}

function featureLabel(key: string, value: unknown): string | null {
  if (value === null || value === undefined || value === "") return null;
  const label = words(key);
  if (typeof value === "boolean") return `${label} ${value ? "on" : "off"}`;
  if (typeof value === "string" || typeof value === "number") return `${label}: ${value}`;
  return null;
}

function tierFeatures(tier: VideoPriceTier): string[] {
  const features = [
    tier.quality ? words(tier.quality) : null,
    typeof tier.sound === "boolean" ? `Audio ${tier.sound ? "on" : "off"}` : null,
    ...Object.entries(tier)
      .filter(([key]) => !NON_FEATURE_KEYS.has(key))
      .map(([key, value]) => featureLabel(key, value)),
  ];

  return features.filter((feature): feature is string => Boolean(feature));
}

export function normalizeResolution(value: unknown): string | null {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const text = String(value).trim();
  if (!text) return null;
  return /^\d+p$/i.test(text) ? text.toLowerCase() : text;
}

function booleanParam(value: unknown): boolean | null {
  if (value === true || value === "true") return true;
  if (value === false || value === "false") return false;
  return null;
}

/** Enabled per-second components of the conditional `video_pricing` format. */
export function videoPriceComponents(pricing: VideoPricing | null | undefined): VideoPriceComponent[] {
  return (pricing?.video_pricing?.components ?? []).filter((component) => {
    if (!component || component.enabled === false) return false;
    const unit = component.unit?.toLowerCase();
    return (!unit || unit === "second" || unit === "seconds") && priceValue(component.public_price_usd) !== null;
  });
}

function componentRate(component: VideoPriceComponent): FlatVideoRate {
  const when = component.when ?? {};
  const features: string[] = [];
  let resolution: string | undefined;
  for (const [key, value] of Object.entries(when)) {
    if (key === "resolution" || key === "size") {
      resolution = normalizeResolution(value) ?? undefined;
      continue;
    }
    const flag = booleanParam(value);
    if ((key === "audio" || key === "sound") && flag !== null) {
      features.push(`Audio ${flag ? "on" : "off"}`);
      continue;
    }
    const feature = featureLabel(key, flag ?? value);
    if (feature) features.push(feature);
  }
  return { resolution, features, price: priceValue(component.public_price_usd) as string };
}

function flattenVideoRates(pricing: VideoPricing | null | undefined): FlatVideoRate[] {
  const componentRates = videoPriceComponents(pricing).map(componentRate);
  return [...componentRates, ...(pricing?.route_prices_usd_per_second ?? []).flatMap((route) => {
    const tiers = route.price_tiers_usd_per_second ?? [];
    if (!tiers.length) {
      const price = priceValue(route.public_price_usd_per_second);
      return price ? [{ requestLabel: requestLabel(route.request_type), resolution: undefined, features: [], price }] : [];
    }

    return tiers.flatMap((tier) => {
      const price = priceValue(tier.public_price_usd_per_second ?? route.public_price_usd_per_second);
      if (!price) return [];

      return [{
        requestLabel: requestLabel(route.request_type),
        resolution: tier.resolution ?? tier.size,
        features: tierFeatures(tier),
        price,
      }];
    });
  })];
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

export function videoPriceOptions(pricing: VideoPricing | null | undefined): VideoPriceOption[] {
  const rates = flattenVideoRates(pricing);
  const byConfiguration = new Map<string, FlatVideoRate & { requestLabels: string[] }>();

  for (const rate of rates) {
    const key = [rate.price, rate.resolution ?? "", ...rate.features].join("|");
    const existing = byConfiguration.get(key);
    const labels = rate.requestLabel ? [rate.requestLabel] : [];
    if (existing) existing.requestLabels = unique([...existing.requestLabels, ...labels]);
    else byConfiguration.set(key, { ...rate, requestLabels: labels });
  }

  const byResolution = new Map<string, { price: string; requestLabels: string[]; resolutions: string[]; features: string[] }>();
  for (const rate of byConfiguration.values()) {
    const requestLabels = [...rate.requestLabels].sort((left, right) => {
      const order = ["Text prompt", "Image reference", "Video reference", "Audio reference", "Reference media"];
      return (order.indexOf(left) === -1 ? order.length : order.indexOf(left)) - (order.indexOf(right) === -1 ? order.length : order.indexOf(right));
    });
    const key = [rate.price, [...requestLabels].sort().join("|"), ...rate.features].join("|");
    const existing = byResolution.get(key);
    const resolutions = rate.resolution ? [rate.resolution] : [];
    if (existing) existing.resolutions = unique([...existing.resolutions, ...resolutions]);
    else byResolution.set(key, { price: rate.price, requestLabels, resolutions, features: rate.features });
  }

  return [...byResolution.values()]
    .sort((left, right) => Number(left.price) - Number(right.price) || left.requestLabels.join().localeCompare(right.requestLabels.join()))
    .map((rate) => ({
      label: [rate.requestLabels.join(" / "), rate.resolutions.join(" / "), ...rate.features].filter(Boolean).join(" · "),
      price: rate.price,
    }));
}

export function startingVideoPrice(pricing: VideoPricing | null | undefined): string | null {
  const prices = videoPriceOptions(pricing).map((option) => option.price);
  return prices.length ? prices.reduce((minimum, price) => Number(price) < Number(minimum) ? price : minimum) : null;
}

export type VideoSpec = { label: "Duration" | "Resolution" | "Audio"; value: string };

type VideoSpecModel = {
  pricing?: VideoPricing | null;
  capabilities?: { supported_seconds?: unknown; supported_sizes?: unknown } | null;
};

function numberList(value: unknown): number[] {
  return Array.isArray(value) ? value.filter((item): item is number => typeof item === "number" && Number.isFinite(item) && item > 0) : [];
}

function stringList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string" && item.trim() !== "") : [];
}

export function formatDurations(seconds: number[]): string | null {
  const values = [...new Set(seconds)].sort((left, right) => left - right);
  if (!values.length) return null;
  if (values.length === 1) return `${values[0]}s`;
  const contiguous = values.every((value, index) => index === 0 || value - values[index - 1] === 1);
  return contiguous || values.length > 4 ? `${values[0]}–${values[values.length - 1]}s` : `${values.join(", ")}s`;
}

function resolutionRank(value: string): number {
  const progressive = /^(\d+)p$/i.exec(value);
  if (progressive) return Number(progressive[1]);
  const dimensions = /^(\d+)\s*[x×]\s*(\d+)$/i.exec(value);
  if (dimensions) return Math.min(Number(dimensions[1]), Number(dimensions[2]));
  return Number.MAX_SAFE_INTEGER;
}

/** Short, card-sized facts about a video model: durations, sizes and audio support. */
export function videoSpecs(model: VideoSpecModel): VideoSpec[] {
  const pricing = model.pricing ?? undefined;
  const conditional = pricing?.video_pricing ?? undefined;
  const components = videoPriceComponents(pricing);
  const specs: VideoSpec[] = [];

  const seconds = numberList(model.capabilities?.supported_seconds);
  const duration = formatDurations(seconds.length ? seconds : numberList(conditional?.supported_seconds));
  if (duration) specs.push({ label: "Duration", value: duration });

  const resolutions = unique(
    [
      ...stringList(model.capabilities?.supported_sizes),
      ...stringList(conditional?.resolution_values),
      ...components.map((component) => component.when?.resolution ?? component.when?.size),
      ...(pricing?.route_prices_usd_per_second ?? []).flatMap((route) =>
        (route.price_tiers_usd_per_second ?? []).map((tier) => tier.resolution ?? tier.size)
      ),
    ]
      .map(normalizeResolution)
      .filter((value): value is string => Boolean(value))
  ).sort((left, right) => resolutionRank(left) - resolutionRank(right) || left.localeCompare(right));
  if (resolutions.length) specs.push({ label: "Resolution", value: resolutions.join(" / ") });

  const audioFlags = new Set(
    [
      ...components.map((component) => booleanParam(component.when?.audio ?? component.when?.sound)),
      ...(pricing?.route_prices_usd_per_second ?? []).flatMap((route) =>
        (route.price_tiers_usd_per_second ?? []).map((tier) => (typeof tier.sound === "boolean" ? tier.sound : null))
      ),
    ].filter((flag): flag is boolean => flag !== null)
  );
  if (audioFlags.size === 2) specs.push({ label: "Audio", value: "Optional" });
  else if (audioFlags.has(true)) specs.push({ label: "Audio", value: "Included" });
  else if (audioFlags.has(false)) specs.push({ label: "Audio", value: "None" });

  return specs;
}
