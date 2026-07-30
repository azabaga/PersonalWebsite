import { ExternalLink, Trophy } from "lucide-react";
import { Section } from "../components/Section";
import { TagList } from "../components/TagList";
import { achievements } from "../data/achievements";
import innovationImage from "../../DSC_8120.webp";
import styles from "../styles/achievements.module.css";

export function AchievementsSection() {
  return (
    <Section id="achievements" eyebrow="Selected achievement" title="Achievements">
      <div className={styles.stack}>
        {achievements.map((achievement) => (
          <article key={achievement.title} className={styles.featureCard}>
            <div className={styles.content}>
              <div className={styles.copy}>
                <div className={styles.header}>
                  <div>
                    <p className={styles.kicker}>{achievement.year}</p>
                    <h3>{achievement.title}</h3>
                  </div>
                  <p className={styles.badge}>
                    <Trophy size={16} aria-hidden="true" />
                    {achievement.award}
                  </p>
                </div>

                <p className={styles.summary}>{achievement.summary}</p>

                <dl className={styles.details}>
                  <div>
                    <dt>Recognition</dt>
                    <dd>{achievement.impact}</dd>
                  </div>
                  <div>
                    <dt>Project context</dt>
                    <dd>{achievement.context}</dd>
                  </div>
                </dl>

                <TagList items={achievement.tags} />

                <div className={styles.links}>
                  {achievement.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      <ExternalLink size={16} aria-hidden="true" />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <figure className={styles.mediaCard}>
                <img src={innovationImage} alt={achievement.imageAlt} className={styles.image} />
                <figcaption>{achievement.imageCaption}</figcaption>
              </figure>
            </div>

            <div className={styles.videoBlock}>
              <div className={styles.videoHeader}>
                <p className={styles.kicker}>Project video</p>
                <p className={styles.videoNote}>Embedded YouTube player, fully static and GitHub Pages compatible.</p>
              </div>
              <div className={styles.videoFrame}>
                <iframe
                  src={achievement.youtubeEmbedUrl}
                  title={`${achievement.title} video`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
