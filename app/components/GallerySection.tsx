import Image from "next/image";

const galleryItems = [
  {
    id: "gallery-1",
    src: "/img/8.jpeg",
    alt: "Luxurious living room with premium sofa",
    label: "Luxury Living Room",
    span: "lg:col-span-2",
    aspectClass: "aspect-[16/9]",
  },
  {
    id: "gallery-2",
    src: "/img/9.jpeg",
    alt: "Elegant high-quality sofa",
    label: "Elegant Sofa",
    span: "",
    aspectClass: "aspect-square",
  },
  {
    id: "gallery-3",
    src: "/img/10.jpeg",
    alt: "Premium elegant dining room",
    label: "Premium Dining Room",
    span: "",
    aspectClass: "aspect-square",
  },
  {
    id: "gallery-4",
    src: "/img/6.jpeg",
    alt: "Modern luxury bedroom",
    label: "Modern Bedroom",
    span: "",
    aspectClass: "aspect-square",
  },
  {
    id: "gallery-5",
    src: "/img/7.jpeg",
    alt: "Premium custom cabinet",
    label: "Custom Cabinet",
    span: "",
    aspectClass: "aspect-square",
  },
  {
    id: "gallery-6",
    src: "/img/5.jpeg",
    alt: "Elegant office with premium furniture",
    label: "Premium Office",
    span: "lg:col-span-2",
    aspectClass: "aspect-[16/9]",
  },
];

export default function GallerySection() {
  return (
    <section id="galeri" className="py-24 md:py-36" style={{ background: "var(--color-warm-white)" }}>
      <div className="section-wrapper">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label block mb-4">Room Inspiration</span>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 700,
              color: "#3a2a18",
              marginBottom: "1rem",
            }}
          >
            Furniture Inspiration Gallery
          </h2>
          <div className="gold-divider max-w-xs" style={{ margin: "0 auto 1rem" }}>
            <div className="gold-line" style={{ flex: "none", margin: 0 }} />
            <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--color-gold)" style={{ flexShrink: 0 }}>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <div className="gold-line" style={{ flex: "none", margin: 0 }} />
          </div>
          <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: "#5c4022" }}>
            Explore a variety of premium interior design inspirations that bring
            beauty and luxury to every detail of your space.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              id={item.id}
              className={`gallery-item ${item.span}`}
            >
              <div className={`relative ${item.aspectClass} overflow-hidden`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="gallery-overlay" />
                <div className="gallery-label">
                  <p className="text-white text-xs font-semibold tracking-widest uppercase">
                    {item.label}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="text-center mt-12">
          <p className="text-sm italic" style={{ color: "var(--color-wood-light)" }}>
            * Gallery showcases premium interior design concepts
          </p>
        </div>
      </div>
    </section>
  );
}
