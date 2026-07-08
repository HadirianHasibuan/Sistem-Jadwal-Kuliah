import React from 'react';

interface FlatListProps<T> {
  data: T[];
  renderItem: (info: { item: T; index: number }) => React.ReactNode;
  keyExtractor: (item: T, index: number) => string;
  ItemSeparatorComponent?: React.ComponentType<any> | React.ReactNode;
  ListHeaderComponent?: React.ComponentType<any> | React.ReactNode;
  ListEmptyComponent?: React.ComponentType<any> | React.ReactNode;
}

export function FlatList<T>({
  data,
  renderItem,
  keyExtractor,
  ItemSeparatorComponent,
  ListHeaderComponent,
  ListEmptyComponent,
}: FlatListProps<T>) {
  // Render List Header
  const renderHeader = () => {
    if (!ListHeaderComponent) return null;
    if (React.isValidElement(ListHeaderComponent)) {
      return ListHeaderComponent;
    }
    const HeaderComp = ListHeaderComponent as React.ComponentType<any>;
    return <HeaderComp />;
  };

  // Render Separator
  const renderSeparator = (index: number) => {
    if (!ItemSeparatorComponent || index === data.length - 1) return null;
    if (React.isValidElement(ItemSeparatorComponent)) {
      return React.cloneElement(ItemSeparatorComponent, { key: `sep-${index}` });
    }
    const SeparatorComp = ItemSeparatorComponent as React.ComponentType<any>;
    return <SeparatorComp key={`sep-${index}`} />;
  };

  // Render Empty State
  const renderEmpty = () => {
    if (!ListEmptyComponent) return null;
    if (React.isValidElement(ListEmptyComponent)) {
      return ListEmptyComponent;
    }
    const EmptyComp = ListEmptyComponent as React.ComponentType<any>;
    return <EmptyComp />;
  };

  if (data.length === 0) {
    return (
      <div className="w-full flex flex-col">
        {renderHeader()}
        {renderEmpty()}
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col">
      {renderHeader()}
      <div className="flex flex-col">
        {data.map((item, index) => {
          const key = keyExtractor(item, index);
          return (
            <React.Fragment key={key}>
              {renderItem({ item, index })}
              {renderSeparator(index)}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
