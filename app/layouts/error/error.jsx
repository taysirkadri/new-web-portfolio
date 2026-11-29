import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Heading } from '~/components/heading';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import styles from './error.module.css';

export function Error({ error }) {
  const status = error.status ?? 500;
  const summary =
    status === 404
      ? 'Page not found'
      : status === 405
        ? 'Method not allowed'
        : 'Something went wrong';
  const message =
    status === 404
      ? 'The page you are looking for does not exist or has moved.'
      : status === 405
        ? 'This request method is not supported.'
        : 'An unexpected error occurred. Please try again or return to the homepage.';

  return (
    <section className={styles.page}>
      <Transition in>
        {({ visible }) => (
          <div className={styles.details}>
            <div className={styles.text}>
              <Heading
                className={styles.title}
                data-visible={visible}
                level={0}
                weight="bold"
              >
                {status}
              </Heading>
              <Heading
                aria-hidden
                className={styles.subheading}
                data-visible={visible}
                as="h2"
                level={4}
              >
                <DecoderText text={summary} start={visible} delay={300} />
              </Heading>
              <Text className={styles.description} data-visible={visible} as="p">
                {message}
              </Text>
              <Button
                secondary
                iconHoverShift
                className={styles.button}
                data-visible={visible}
                href="/"
                icon="chevron-right"
              >
                Back to homepage
              </Button>
            </div>
          </div>
        )}
      </Transition>
    </section>
  );
}
