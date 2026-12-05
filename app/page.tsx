import Image from "next/image";
import Navigation from "./components/navigation";
import ProductCan from "./components/product-can";
import ScrollExperience from "./components/scroll-experience";

const products = [
  { name: "Nitro ENG", price: "10.58 $", tone: "orange", size: "small" },
  { name: "Nitro Red", price: "11.00 $", tone: "red", size: "medium" },
  { name: "Nitro Green", price: "12.00 $", tone: "green", size: "featured" },
  { name: "Nitro Sky", price: "11.00 $", tone: "sky", size: "medium" },
  { name: "Nitro Blue", price: "10.58 $", tone: "blue", size: "small" },
] as const;

function SocialLinks() {
  return (
    <nav className="social-links" id="contact" aria-label="Social media">
      <a href="https://www.facebook.com/" aria-label="Facebook">
        <Image src="/assets/facebook.svg" alt="" width={24} height={24} />
      </a>
      <a href="https://www.instagram.com/" aria-label="Instagram">
        <Image src="/assets/instagram.svg" alt="" width={24} height={24} />
      </a>
      <a href="https://x.com/" aria-label="X">
        <Image src="/assets/x.svg" alt="" width={24} height={24} />
      </a>
      <a href="https://www.linkedin.com/" aria-label="LinkedIn">
        <Image src="/assets/linkedin.svg" alt="" width={24} height={24} />
      </a>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="hero section-frame" id="home" aria-labelledby="hero-title">
      <h1 className="hero-title" id="hero-title">Nitro</h1>
      <div className="hero-product reduced-motion-product" aria-hidden="true">
        <ProductCan orientation="horizontal" flavor="green" />
      </div>
      <div className="hero-footer">
        <p className="hero-description">
          Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac.
        </p>
        <div className="hero-actions">
          <a className="button button-light" href="#shop">Buy Now</a>
          <a className="button button-outline" href="#about">More info</a>
        </div>
        <SocialLinks />
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="story section-frame" id="about" aria-label="About Nitro">
      <Image
        className="story-image"
        src="/assets/nitro-football.png"
        alt="Footballer moving through a cloud of light"
        width={1024}
        height={1024}
        sizes="(max-width: 767px) 100vw, 46vw"
        priority={false}
      />
      <div className="story-product reduced-motion-product" aria-hidden="true">
        <ProductCan orientation="horizontal" flavor="green" />
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section className="gallery section-frame" id="shop" aria-labelledby="gallery-title">
      <span id="gallery" className="anchor-marker" aria-hidden="true" />
      <h2 className="visually-hidden" id="gallery-title">Nitro flavors</h2>
      <div className="product-grid">
        {products.map((product) => (
          <article
            className={`product product-${product.size} product-${product.tone}`}
            key={product.name}
          >
            <ProductCan flavor={product.tone} />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>High intensity</p>
              <strong>{product.price}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function OutroSection() {
  return (
    <section className="outro section-frame" id="tutorial" aria-labelledby="outro-title">
      <div className="outro-content">
        <h2 className="outro-title" id="outro-title">
          <span>Wanna know how to</span>
          <span>create this?</span>
        </h2>
        <span className="tutorial-cta">
          <span className="tutorial-play" aria-hidden="true" />
          <span>Watch Tutorial</span>
        </span>
        <p className="outro-follow">Follow @ayzz.thedesigner for more!</p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <ScrollExperience>
      <Navigation />
      <div className="experience-frames">
        <HeroSection />
        <StorySection />
        <GallerySection />
        <OutroSection />
        <h2 className="story-title"><span>Since</span><span>2002</span><span>Prod</span><span>Ucing</span></h2>
        <div className="experience-can" aria-hidden="true">
          <ProductCan flavor="green" />
        </div>
      </div>
    </ScrollExperience>
  );
}
