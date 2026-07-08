import React from 'react';

interface Section<T> {
  title: string;
  data: T[];
}

interface SectionListProps<T> {
  sections: Section<T>[];
  renderItem: (info: { item: T; index: number; section: Section<T> }) => React.ReactNode;
  renderSectionHeader: (info: { section: Section<T> }) => React.ReactNode;
  keyExtractor: (item: T, index: number) => string;
}

export function SectionList<T>({
  sections,
  renderItem,
  renderSectionHeader,
  keyExtractor,
}: SectionListProps<T>) {
  return (
    <div className="w-full flex flex-col">
      {sections.map((section, sectionIndex) => (
        <div key={`section-${sectionIndex}`} className="flex flex-col mb-4">
          {/* Section Header */}
          {renderSectionHeader({ section })}

          {/* Section Items */}
          <div className="flex flex-col">
            {section.data.map((item, index) => {
              const key = keyExtractor(item, index);
              return (
                <React.Fragment key={key}>
                  {renderItem({ item, index, section })}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
