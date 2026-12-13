import { uniqueById } from './uniqueById';

describe('uniqueById', () => {
  it('keeps every item when there are no duplicates', () => {
    const items = [{ id: 1 }, { id: 2 }, { id: 3 }];
    expect(uniqueById(items)).toEqual(items);
  });

  it('drops an article repeated at a page boundary, keeping the first copy', () => {
    // Page 1 ends with article 10. A new article was published, so page 2
    // starts with article 10 again.
    const page1 = [{ id: 11, title: 'new' }, { id: 10, title: 'first copy' }];
    const page2 = [{ id: 10, title: 'second copy' }, { id: 9, title: 'older' }];

    expect(uniqueById([...page1, ...page2])).toEqual([
      { id: 11, title: 'new' },
      { id: 10, title: 'first copy' },
      { id: 9, title: 'older' },
    ]);
  });

  it('keeps the original order', () => {
    const items = [{ id: 3 }, { id: 1 }, { id: 3 }, { id: 2 }, { id: 1 }];
    expect(uniqueById(items).map((item) => item.id)).toEqual([3, 1, 2]);
  });

  it('handles an empty list', () => {
    expect(uniqueById([])).toEqual([]);
  });
});
