import Image from "next/image";

const categories = [
  {
    id: "sofa-premium",
    name: "Premium Sofa",
    desc: "Luxurious sofas crafted with premium materials for your living room",
    img: "/img/1.jpeg",
    tag: "Best Seller",
  },
  {
    id: "dining-table",
    name: "Dining Table",
    desc: "Elegant dining tables made from solid wood for the family",
    img: "/img/2.jpeg",
    tag: "Premium",
  },
  {
    id: "elegant-chair",
    name: "Elegant Chair",
    desc: "Chairs with exclusive design and unmatched comfort",
    img: "/img/3.jpeg",
    tag: "Exclusive",
  },
  {
    id: "wardrobe",
    name: "Wardrobe",
    desc: "Custom wardrobes with premium finishing and smart storage systems",
    img: "/img/4.jpeg",
    tag: "Custom",
  },
  {
    id: "tv-rack",
    name: "TV Rack",
    desc: "Modern minimalist TV racks that beautify your living space",
    img: "/img/5.jpeg",
    tag: "Modern",
  },
  {
    id: "bed-frame",
    name: "Bed Frame",
    desc: "Luxurious bed frames with elegant headboards for a special bedroom",
    img: "/img/6.jpeg",
    tag: "Luxury",
  },
  {
    id: "work-desk",
    name: "Work Desk",
    desc: "Ergonomic desks with professional design for maximum productivity",
    img: "/img/7.jpeg",
    tag: "Ergonomic",
  },
  {
    id: "custom-cabinet",
    name: "Custom Cabinet",
    desc: "Multifunctional cabinets specially designed to suit your space needs",
    img: "/img/8.jpeg",
    tag: "Custom",
  },
  {
    id: "kitchen-set",
    name: "Kitchen Set",
    desc: "Premium kitchen sets with durable materials and aesthetic design",
    img: "/img/9.jpeg",
    tag: "Premium",
  },
  {
    id: "cafe-furniture",
    name: "Cafe & Restaurant Furniture",
    desc: "Bring a premium cafe atmosphere with elegant and durable furniture",
    img: "/img/10.jpeg",
    tag: "Commercial",
  },
  {
    id: "office-furniture",
    name: "Office Furniture",
    desc: "Furnish your office with professional furniture that exudes luxury",
    img: "/img/1.jpeg",
    tag: "Office",
  },
  {
    id: "interior-decor",
    name: "Interior Decoration",
    desc: "Accessories and interior decorations for the perfect finishing touch",
    img: "/img/3.jpeg",
    tag: "Decor",
  },
];

export default function CollectionSection() {
  return (
    <section id="koleksi" className="py-24 md:py-36" style={{ background: "var(--color-warm-white)" }}>
      <div className="section-wrapper">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label block mb-4">Featured Furniture</span>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 700,
              color: "#3a2a18",
              marginBottom: "1rem",
            }}
          >
            Our Furniture Collection
          </h2>
          <div className="gold-divider max-w-xs" style={{ margin: "0 auto 1rem" }}>
            <div className="gold-line" style={{ flex: "none", margin: "0" }} />
            <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--color-gold)" style={{ flexShrink: 0 }}>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <div className="gold-line" style={{ flex: "none", margin: "0" }} />
          </div>
          <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: "#5c4022" }}>
            Discover a wide range of premium furniture pieces designed to bring
            beauty and comfort to every space you inhabit.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div key={cat.id} id={cat.id} className="luxury-card group">
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={cat.img}
                  alt={cat.name}
                  fill
                  className="object-cover object-center transition-transform duration-600 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Badge */}
                <div className="absolute top-3 left-3">
                  <span className="category-badge">{cat.tag}</span>
                </div>
              </div>
              {/* Content */}
              <div className="p-5">
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.3rem",
                    fontWeight: 600,
                    color: "#3a2a18",
                    marginBottom: "0.4rem",
                  }}
                >
                  {cat.name}
                </h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "#7a6244" }}>
                  {cat.desc}
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-px flex-1" style={{ background: "var(--color-parchment)" }} />
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
