import React, { useMemo, useState } from 'react';
import { type TableListProps } from '../types/TableListProps';

function normalize(text: string): string {
    return text
        .toLocaleLowerCase()
        .trim();
}

export function TableList<T extends { city?: string, pais?: string }>({
    data,
    columns
}: TableListProps<T>) {
    const [filter, setFilter] = useState<string>('');

    // Cachear el resultado del filtro
    const filteredData = useMemo(() => {
        // Si no hay filtro, devuelve todos los datos
        if (!filter) return data;
        // Normaliza el filtro
        const needle = normalize(filter);
        // TODO: Filtro de ciudad normalizado
        return data.filter((row) => {
            const city = (row.city ?? '').toString();
            const pais = (row.pais ?? '').toString();
            return normalize(city).includes(needle) || normalize(pais).includes(needle);
        });
    }, [data, filter]);

    return (
        <div className='container-fluid'>
            <div className="row g-3 align-items-center mb-3">
                <div className="col-sm-10 col-md-12">
                    <input
                        type="text"
                        className="form-control"
                        placeholder='Filtrar por ciudad...'
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    />
                </div>
            </div>

            <div className="table-responsive w-100">
                <table className="table table-striped table-hover align-middle w-100">
                    <thead className="table-light">
                        <tr>
                            {columns.map((col) => (
                                <th key={String(col.key)} scope="col">
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.map((row, idx) => (
                            <tr key={idx}>
                                {columns.map((col) => (
                                    <td key={String(col.key)}>
                                        {col.key === 'temperaturaC' ?
                                            (row[col.key] !== undefined ? `${row[col.key]} °C` : '—')
                                            : (row[col.key] as React.ReactNode)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                        {filteredData.length === 0 && (
                            <tr>
                                <td colSpan={columns.length} className="text-center text-muted py-4">
                                    No hay resultados para el filtro actual.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
                <nav aria-label="Page navigation example">
                    <div className="col-auto text-end me-3 mb-3">
                        <span className="text-muted small">
                            {filteredData.length} de {data.length}
                        </span>
                    </div>
                </nav>
            </div>
        </div>
    );
}

export default TableList;


