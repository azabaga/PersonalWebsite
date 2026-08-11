import { Section } from "../components/Section";
import { aboutParagraphs } from "../data/profile";
import graduationImage from "../assets/images/20250607_140942.jpg";
import guitarImage from "../assets/images/FB_IMG_1779303870913.jpg";
import summitImage from "../assets/images/P1271890.jpg";
import styles from "../styles/content.module.css";

const aboutImages = [
  {
    src: graduationImage,
    alt: "Osman Azabagic receiving his diploma on stage during graduation.",
  },
  {
    src: summitImage,
    alt: "Osman Azabagic on a mountain summit in Bosnia and Herzegovina.",
  },
  {
    src: guitarImage,
    alt: "Osman Azabagic playing electric guitar at home.",
  },
] as const;

export function AboutSection() {
  return (
    <Section id="about" eyebrow="Overview" title="About">
      <div className={styles.aboutIntroPanel}>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutCopy}>
            <p className={styles.kicker}>Software x Telecom Systems</p>
            <div className={styles.stack}>
              {aboutParagraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={index === 0 ? styles.aboutIntro : styles.lead}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className={styles.aboutGallery} aria-label="About photo gallery">
            {aboutImages.map((image) => (
              <figure key={image.alt} className={styles.photoCard}>
                <img src={image.src} alt={image.alt} className={styles.photo} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
