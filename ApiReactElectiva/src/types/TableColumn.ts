export type TableColumn<T> = {
    key: keyof T;
    header: string;
};