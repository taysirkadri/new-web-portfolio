import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { Fragment, useState } from 'react';
import styles from './profile.module.css';

const ProfileText = ({ visible, titleId }) => (
  <Fragment>
    <Heading className={styles.title} data-visible={visible} level={3} id={titleId}>
      <DecoderText text="Hi, I’m Taysir" start={visible} delay={500} />
    </Heading>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I’m an AI Engineering student at ENSTA in Algeria and president of the CODEC scientific
      club. I build practical AI, automation, and full-stack applications, turning complex ideas
      into useful tools.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      My work spans AI and machine learning, LLM and RAG workflows, scientific simulations, and
      interactive web experiences. I’m especially interested in building software that helps
      people visualize, automate, and solve real problems.{' '}
      <Link href="/media/taysir-kadri-cv.pdf" target="_blank">
        Download my CV
      </Link>
    </Text>
  </Fragment>
);

export const Profile = ({ id, visible, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;

  return (
    <Section
      className={styles.profile}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible || focused} timeout={0}>
        {({ visible, nodeRef }) => (
          <div className={styles.content} ref={nodeRef}>
            <div className={styles.column}>
              <ProfileText visible={visible} titleId={titleId} />
              <Button
                secondary
                className={styles.button}
                data-visible={visible}
                href="mailto:at.kadri@ensta.edu.dz"
                icon="send"
              >
                Get in touch
              </Button>
            </div>
            <div className={styles.column}>
              <div className={styles.tag} aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={!visible}
                  collapseDelay={1000}
                />
                <div className={styles.tagText} data-visible={visible}>
                  About me
                </div>
              </div>
              <div className={styles.profileCard} data-visible={visible}>
                <span>BUILD · VISUALIZE · AUTOMATE · SCALE</span>
                <h4>Areas of focus</h4>
                <ul>
                  <li>AI, machine learning, LLMs &amp; RAG</li>
                  <li>Full-stack web applications</li>
                  <li>Scientific simulations &amp; visualization</li>
                  <li>Automation and developer tools</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
};
