import React from 'react';
import { Typography } from 'antd';
import { maxBy } from 'lodash';

export interface ITableSelectorItem {
  key: string | number;
  label: string;
}

interface ITableSelectorProps {
  items: ITableSelectorItem[][];
  selectedItems?: ITableSelectorItem[];
  onSelect?(item: ITableSelectorItem): void;
}

const { Text } = Typography;

const TableSelector: React.FC<ITableSelectorProps> = ({ items, selectedItems, onSelect }) => {
  const maxCount = maxBy(items, (item) => item.length)?.length ?? 1;

  return (
    <div className="effect__border rounded shadow" style={{ width: 'unset' }}>
      <div className="component__table_selector rounded">
        {items.map((arr, i) => (
          <div className="table_selector__row" key={`row_${i}`} style={{ gridTemplateColumns: `repeat(${maxCount}, 1fr)` }}>
            {arr.map((item, j) => (
              <Text onClick={() => onSelect?.(item)} className={selectedItems?.includes(item) ? 'selected' : ''} key={`col_${i}_{${j}}`}>
                {item.label}
              </Text>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TableSelector;
