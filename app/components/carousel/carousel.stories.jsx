import { Carousel } from '~/components/carousel';
import { StoryContainer } from '../../../.storybook/story-container';

export default {
  title: 'Carousel',
};

export const Images = () => (
  <StoryContainer>
    <Carousel
      style={{ maxWidth: 800, width: '100%' }}
      placeholder="/media/smartdispatch.png"
      images={[
        {
          src: '/media/smartdispatch.png',
          alt: 'SmartDispatch project preview',
        },
        {
          src: '/media/dash.png',
          alt: 'DASH project preview',
        },
      ]}
      width={1280}
      height={800}
    />
  </StoryContainer>
);
