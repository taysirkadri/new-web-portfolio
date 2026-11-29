import { Button } from '~/components/button';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useInViewport } from '~/hooks/useInViewport';
import styles from './project-summary.module.css';

const videoViewportOptions = { rootMargin: '100px 0px' };

export function ProjectSummary({
  id,
  visible: sectionVisible,
  sectionRef,
  index,
  title,
  description,
  meta,
  stack,
  model,
  buttonText,
  buttonLink,
  alternate,
  ...rest
}) {
  const [focused, setFocused] = useState(false);
  const previewRef = useRef(null);
  const videoRef = useRef(null);
  const previewVisible = useInViewport(
    previewRef,
    false,
    videoViewportOptions,
    model.type === 'video'
  );
  const reduceMotion = useReducedMotion();
  const shouldAutoplay = previewVisible && !reduceMotion;
  const titleId = `${id}-title`;
  const indexText = index < 10 ? `0${index}` : index;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldAutoplay) {
      video.play().catch(error => {
        if (error.name !== 'NotAllowedError') {
          console.error(`Unable to autoplay the ${title} project preview.`, error);
        }
      });
    } else {
      video.pause();
    }
  }, [shouldAutoplay, title]);

  function renderDetails(visible) {
    return (
      <div className={styles.details}>
        <div aria-hidden className={styles.index}>
          <Divider
            notchWidth="64px"
            notchHeight="8px"
            collapsed={!visible}
            collapseDelay={1000}
          />
          <span className={styles.indexNumber} data-visible={visible}>
            {indexText}
          </span>
        </div>
        <Heading
          level={3}
          as="h2"
          className={styles.title}
          data-visible={visible}
          id={titleId}
        >
          {title}
        </Heading>
        {meta && (
          <Text className={styles.meta} data-visible={visible} size="s" as="p">
            {meta}
          </Text>
        )}
        <Text className={styles.description} data-visible={visible} as="p">
          {description}
        </Text>
        {stack?.length > 0 && (
          <ul className={styles.stack} aria-label={`${title} technologies`}>
            {stack.map(technology => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}
        <div className={styles.button} data-visible={visible}>
          <Button iconHoverShift href={buttonLink} iconEnd="arrow-right">
            {buttonText}
          </Button>
        </div>
      </div>
    );
  }

  function renderPreview() {
    return (
      <div className={styles.preview}>
        <div
          className={styles.mediaPreview}
          data-video={model.type === 'video' || undefined}
          ref={previewRef}
        >
          {model.type === 'video' ? (
            <video
              ref={videoRef}
              autoPlay={shouldAutoplay}
              controls
              loop
              muted
              playsInline
              preload={shouldAutoplay ? 'auto' : 'none'}
              aria-label={model.alt}
            >
              <source src={model.src} type={model.mediaType} />
              Your browser does not support embedded video.
            </video>
          ) : (
            <img src={model.src} alt={model.alt} loading="lazy" decoding="async" />
          )}
        </div>
      </div>
    );
  }

  return (
    <Section
      className={styles.summary}
      data-alternate={alternate}
      data-first={index === 1}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      aria-labelledby={titleId}
      ref={sectionRef}
      id={id}
      tabIndex={-1}
      {...rest}
    >
      <div className={styles.content}>
        <Transition in={sectionVisible || focused}>
          {({ visible }) => (
            <>
              {!alternate && (
                <>
                  {renderDetails(visible)}
                  {renderPreview()}
                </>
              )}
              {alternate && (
                <>
                  {renderPreview()}
                  {renderDetails(visible)}
                </>
              )}
            </>
          )}
        </Transition>
      </div>
    </Section>
  );
}
