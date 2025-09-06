import type { TableColumn } from "./TableColumn";

// Props para el componente TableList
export type TableListProps<T extends { city?: string }> = {
    data: T[];
    columns: TableColumn<T>[];
};