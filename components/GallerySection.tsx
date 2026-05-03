import { GalleryPlaceholderIcon } from "./icons/GalleryPlaceholderIcon";

export function GallerySection() {
  return (
    <section id="gallery">
      <div className="section-header">
        <div className="section-tag">Our Work</div>
        <h2 className="section-title">
          Results That <em>Speak</em> for Themselves
        </h2>
        <div className="section-rule" />
      </div>
      <div className="gallery-grid">
        <div className="gallery-item large">
          <div className="gallery-placeholder" style={{ minHeight: 460 }}>
            <div className="gallery-icon">
              <GalleryPlaceholderIcon />
            </div>
            <span className="gallery-label">Before / After</span>
          </div>
          <div className="gallery-caption">
            <div className="gallery-caption-title">2022 BMW M4 Competition</div>
            <div className="gallery-caption-sub">Full Concierge Detail · Paint Correction</div>
          </div>
        </div>
        <div className="gallery-item tall">
          <div className="gallery-placeholder">
            <div className="gallery-icon">
              <GalleryPlaceholderIcon />
            </div>
            <span className="gallery-label">Interior</span>
          </div>
          <div className="gallery-caption">
            <div className="gallery-caption-title">Mercedes GLE · Interior</div>
            <div className="gallery-caption-sub">Signature Detail</div>
          </div>
        </div>
        <div className="gallery-item wide">
          <div className="gallery-placeholder">
            <div className="gallery-icon">
              <GalleryPlaceholderIcon />
            </div>
            <span className="gallery-label">Exterior</span>
          </div>
          <div className="gallery-caption">
            <div className="gallery-caption-title">Porsche 911 · Exterior</div>
            <div className="gallery-caption-sub">Concierge + Ceramic</div>
          </div>
        </div>
        <div className="gallery-item small">
          <div className="gallery-placeholder">
            <div className="gallery-icon">
              <GalleryPlaceholderIcon />
            </div>
            <span className="gallery-label">Wheels</span>
          </div>
        </div>
        <div className="gallery-item medium">
          <div className="gallery-placeholder">
            <div className="gallery-icon">
              <GalleryPlaceholderIcon />
            </div>
            <span className="gallery-label">Engine Bay</span>
          </div>
        </div>
      </div>
    </section>
  );
}
