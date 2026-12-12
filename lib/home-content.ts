// Preview images are captures of the deployed demos using their synthetic presets.
export const featuredWork = [
  {
    slug: "esplain",
    preview: "/images/projects/esplain-demo.jpg",
    previewWidth: 1136,
    previewHeight: 640,
    previewAlt: "EsPlain demo showing an example Elasticsearch query alongside its clause breakdown.",
    caption: "Browser demo · example product-search query",
    decision: "The Go analysis core runs in WebAssembly, so pasted queries stay in the browser."
  },
  {
    slug: "arpkit",
    preview: "/images/projects/arpkit-demo.jpg",
    previewWidth: 1192,
    previewHeight: 419,
    previewAlt: "Arpkit demo showing a NUMA node, shared cache, and numbered logical CPUs.",
    caption: "Browser visualizer · synthetic machine capture",
    decision: "Explicit CPU mappings stay separate from inferred topology when captures are incomplete."
  }
] as const;

export const selectedWritingSlugs = [
  "hosho-db-monitoring-tool",
  "logstash-elasticsearch-performance-gotchas",
  "nimbus-flexible-baremetal-provisioning"
] as const;
