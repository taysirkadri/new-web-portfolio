import { Link } from '~/components/link';
import { StoryContainer } from '../../../.storybook/story-container';
import config from '~/config.json';

export default {
  title: 'Link',
};

export const Default = () => (
  <StoryContainer style={{ fontSize: 18 }}>
    <Link href={config.repo}>Primary link</Link>
    <Link secondary href={config.repo}>
      Secondary link
    </Link>
  </StoryContainer>
);
