import { Footer } from '~/components/footer';
import { baseMeta } from '~/utils/meta';
import { Intro } from './intro';
import { Profile } from './profile';
import { ProjectSummary } from './project-summary';
import { projects } from './projects';
import { createRef, useEffect, useMemo, useRef, useState } from 'react';
import config from '~/config.json';
import styles from './home.module.css';

export const meta = () => {
  return baseMeta({
    title: 'AI Engineer + Full-Stack Developer',
    description: `${config.name} is an AI Engineering student and full-stack developer building AI, automation, and interactive software projects.`,
  });
};

export const Home = () => {
  const [visibleSections, setVisibleSections] = useState([]);
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);
  const intro = useRef();
  const projectRefs = useMemo(() => projects.map(() => createRef()), []);
  const details = useRef();

  useEffect(() => {
    const sections = [intro, ...projectRefs, details];

    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const section = entry.target;
            observer.unobserve(section);
            if (visibleSections.includes(section)) return;
            setVisibleSections(prevSections => [...prevSections, section]);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    sections.forEach(section => {
      sectionObserver.observe(section.current);
    });

    indicatorObserver.observe(intro.current);

    return () => {
      sectionObserver.disconnect();
      indicatorObserver.disconnect();
    };
  }, [projectRefs, visibleSections]);

  return (
    <div className={styles.home}>
      <Intro
        id="intro"
        sectionRef={intro}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />
      {projects.map((project, index) => {
        const sectionRef = projectRefs[index];

        return (
          <ProjectSummary
            key={project.title}
            id={`project-${index + 1}`}
            alternate={index % 2 === 1}
            sectionRef={sectionRef}
            visible={visibleSections.includes(sectionRef.current)}
            index={index + 1}
            title={project.title}
            description={project.description}
            meta={project.meta}
            stack={project.stack}
            buttonText="View project"
            buttonLink={project.href}
            model={{
              type: project.mediaType.startsWith('video/') ? 'video' : 'image',
              src: project.media,
              mediaType: project.mediaType,
              alt: project.alt,
            }}
          />
        );
      })}
      <Profile
        sectionRef={details}
        visible={visibleSections.includes(details.current)}
        id="details"
      />
      <div className={styles.contact} id="contact">
        <Footer />
      </div>
    </div>
  );
};
