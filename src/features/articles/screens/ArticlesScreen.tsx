import { useCallback, useMemo, useState } from 'react';
import { FlatList, RefreshControl } from 'react-native';

import { Banner } from '../../../components/Banner';
import { Button } from '../../../components/Button';
import { LoadingView } from '../../../components/LoadingView';
import { StateView } from '../../../components/StateView';
import type { HomeStackScreenProps } from '../../../navigation/types';
import { makeStyles, spacing, useTheme } from '../../../theme';
import { getErrorMessage } from '../../../utils/getErrorMessage';
import { uniqueById } from '../../../utils/uniqueById';
import { useGetArticlesInfiniteQuery } from '../articlesApi';
import { ArticleCard } from '../components/ArticleCard';
import { ListFooter } from '../components/ListFooter';
import type { Article } from '../types';

export function ArticlesScreen({ navigation }: HomeStackScreenProps<'Articles'>) {
  const { colors } = useTheme();
  const styles = useStyles();
  const {
    data,
    error,
    isLoading,
    isError,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useGetArticlesInfiniteQuery();

  // Only true while the user's pull-to-refresh is running, so the top spinner
  // doesn't also show when the next page is loading.
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Join all loaded pages into one list and drop any repeated article.
  const articles = useMemo(
    () => uniqueById(data?.pages.flatMap((page) => page.results) ?? []),
    [data],
  );

  const openArticle = useCallback(
    (id: number) => navigation.navigate('ArticleDetails', { id }),
    [navigation],
  );

  const renderArticle = useCallback(
    ({ item }: { item: Article }) => <ArticleCard article={item} onPress={openArticle} />,
    [openArticle],
  );

  // Called by FlatList when the user scrolls near the bottom. The checks stop
  // it from asking for the same page twice, asking past the last page, or
  // retrying a failed page on its own (the footer has a "Try again" button).
  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetching && !isFetchNextPageError) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetching, isFetchNextPageError, fetchNextPage]);

  // Pull-to-refresh: reload from the first page (see refetchCachedPages in articlesApi).
  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await refetch();
    } finally {
      setIsRefreshing(false);
    }
  }, [refetch]);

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

  // A refresh failed but older articles are still on screen.
  const refreshFailed = isError && !isFetchNextPageError && articles.length > 0;

  // 3. The list, or the empty state when the API returned no articles.
  return (
    <FlatList
      data={articles}
      keyExtractor={(article) => String(article.id)}
      renderItem={renderArticle}
      style={styles.list}
      contentContainerStyle={styles.content}
      onEndReached={loadMore}
      // Start loading when the user is half a screen from the bottom.
      onEndReachedThreshold={0.5}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={refresh}
          colors={[colors.primary]}
          tintColor={colors.primary}
        />
      }
      ListHeaderComponent={
        refreshFailed ? (
          <Banner type="error" message={`Couldn't refresh. ${getErrorMessage(error)}`} />
        ) : undefined
      }
      ListFooterComponent={
        articles.length > 0 ? (
          <ListFooter
            isLoadingMore={isFetchingNextPage}
            hasError={isFetchNextPageError}
            isEnd={!hasNextPage}
            onRetry={() => fetchNextPage()}
          />
        ) : undefined
      }
      ListEmptyComponent={
        <StateView
          icon="inbox"
          title="No articles yet"
          message="There's no space news right now. Pull down to refresh."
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
    // Keep cards a readable width on tablets.
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
}));
