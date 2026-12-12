import { Button } from '../../../components/Button';
import { StateView } from '../../../components/StateView';
import type { HomeStackScreenProps } from '../../../navigation/types';

// Placeholder: the infinite-scroll article list replaces this in the API step.
export function ArticlesScreen({ navigation }: HomeStackScreenProps<'Articles'>) {
  return (
    <StateView
      icon="globe"
      title="Latest space news"
      message="The article list comes in the API step."
    >
      <Button
        title="Open a sample article"
        icon="chevron-right"
        onPress={() => navigation.navigate('ArticleDetails', { id: 1 })}
      />
    </StateView>
  );
}
