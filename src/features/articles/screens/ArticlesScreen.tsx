import { useCallback, useMemo } from 'react';
import { FlatList, StyleSheet } from 'react-native';

import { Button } from '../../../components/Button';
import { LoadingView } from '../../../components/LoadingView';
import { StateView } from '../../../components/StateView';
import type { HomeStackScreenProps } from '../../../navigation/types';
import { colors, spacing } from '../../../theme';
import { getErrorMessage } from '../../../utils/getErrorMessage';
import { useGetArticlesInfiniteQuery } from '../articlesApi';
import { ArticleCard } from '../components/ArticleCard';
import type { Article } from '../types';

export function ArticlesScreen({ navigation }: HomeStackScreenProps<'Articles'>) {
  const { data, error, isLoading, isError, isFetching, refetch } = useGetArticlesInfiniteQuery();

  // The API returns pages; the list needs one flat array of articles.
  const articles = useMemo(() => data?.pages.flatMap((page) => page.results) ?? [], [data]);

  const openArticle = useCallback(
    (id: number) => navigation.navigate('ArticleDetails', { id }),
    [navigation],
  );

  const renderArticle = useCallback(
    ({ item }: { item: Article }) => <ArticleCard article={item} onPress={openArticle} />,
    [openArticle],
  );

  // 1. Loading: first request still running.
  if (isLoading) {
    return <LoadingView message="Loading space news…" />;
  }

  // 2. Error: the request failed and there is nothing to show.
  if (isError && articles.length === 0) {
    return (
      <StateView icon="alert-triangle" title="Couldn't load articles" message={getErrorMessage(error)}>
        <Button title="Retry" icon="refresh-cw" onPress={() => refetch()} loading={isFetching} />
      </StateView>
    );
  }

  // 3. The list, or the empty state when the API returned no articles.
  return (
    <FlatList
      data={articles}
      keyExtractor={(article) => String(article.id)}
      renderItem={renderArticle}
      contentContainerStyle={styles.content}
      style={styles.list}
      ListEmptyComponent={
        <StateView
          icon="inbox"
          title="No articles yet"
          message="There's no space news right now. Check back soon."
        >
          <Button
            title="Refresh"
            icon="refresh-cw"
            variant="secondary"
            onPress={() => refetch()}
            loading={isFetching}
          />
        </StateView>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    gap: spacing.lg,
    padding: spacing.lg,
    // Keep cards a readable width on tablets.
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
});
