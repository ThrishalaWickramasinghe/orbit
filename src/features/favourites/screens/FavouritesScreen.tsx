import { useCallback } from 'react';
import { FlatList } from 'react-native';

import { StateView } from '../../../components/StateView';
import type { MainTabScreenProps } from '../../../navigation/types';
import { useAppSelector } from '../../../store/hooks';
import { makeStyles, spacing } from '../../../theme';
import { ArticleCard } from '../../articles/components/ArticleCard';
import type { Article } from '../../articles/types';
import { selectFavourites } from '../favouritesSlice';

export function FavouritesScreen({ navigation }: MainTabScreenProps<'Favourites'>) {
  const styles = useStyles();
  const favourites = useAppSelector(selectFavourites);

  // Details lives in the Home stack, so open it through the Home tab.
  const openArticle = useCallback(
    (id: number) => navigation.navigate('HomeTab', { screen: 'ArticleDetails', params: { id } }),
    [navigation],
  );

  const renderArticle = useCallback(
    ({ item }: { item: Article }) => <ArticleCard article={item} onPress={openArticle} />,
    [openArticle],
  );

  return (
    <FlatList
      data={favourites}
      keyExtractor={(article) => String(article.id)}
      renderItem={renderArticle}
      style={styles.list}
      contentContainerStyle={styles.content}
      ListEmptyComponent={
        <StateView
          icon="heart"
          title="No favourites yet"
          message="Tap the heart on an article to save it here. Saved articles stay after you close the app."
        />
      }
    />
  );
}

const useStyles = makeStyles((colors) => ({
  list: {
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    gap: spacing.lg,
    padding: spacing.lg,
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
}));
