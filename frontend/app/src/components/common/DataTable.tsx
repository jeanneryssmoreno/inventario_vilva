import { useState } from 'react';
import type { ReactNode } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';
import LoadingSpinner from './LoadingSpinner';
import EmptyState from './EmptyState';
import ErrorAlert from './ErrorAlert';

export interface Column<T> {
    id: string;
    label: string;
    minWidth?: number;
    align?: 'left' | 'right' | 'center';
    format?: (value: any, row: T) => ReactNode;
    getValue?: (row: T) => any;
}

export interface RowAction<T> {
    icon: ReactNode;
    label: string;
    onClick: (row: T) => void;
    color?: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
}

interface DataTableProps<T> {
    columns: Column<T>[];
    data: T[];
    loading?: boolean;
    error?: string;
    onRowClick?: (row: T) => void;
    actions?: RowAction<T>[];
    emptyMessage?: string;
    rowsPerPageOptions?: number[];
    getRowId?: (row: T, index: number) => string | number;
}

/**
 * Tabla genérica reutilizable con paginación, acciones y estados
 */
function DataTable<T>({
    columns,
    data,
    loading = false,
    error,
    onRowClick,
    actions = [],
    emptyMessage = 'No hay datos para mostrar',
    rowsPerPageOptions = [10, 25, 50],
    getRowId,
}: DataTableProps<T>) {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(rowsPerPageOptions[0]);

    // Default getRowId implementation
    const getRowIdFn = getRowId || ((_row: T, index: number) => index);

    const handleChangePage = (_event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <ErrorAlert error={error} />;
    }

    if (data.length === 0) {
        return <EmptyState message={emptyMessage} />;
    }

    const paginatedData = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <Paper sx={{ width: '100%', overflow: 'hidden' }}>
            <TableContainer>
                <Table stickyHeader>
                    <TableHead>
                        <TableRow>
                            {columns.map((column) => (
                                <TableCell
                                    key={column.id}
                                    align={column.align}
                                    style={{ minWidth: column.minWidth }}
                                >
                                    {column.label}
                                </TableCell>
                            ))}
                            {actions.length > 0 && (
                                <TableCell align="center" style={{ minWidth: 100 }}>
                                    Acciones
                                </TableCell>
                            )}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row, index) => {
                            const rowId = getRowIdFn(row, index);
                            return (
                                <TableRow
                                    hover
                                    key={rowId}
                                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                                    sx={{ cursor: onRowClick ? 'pointer' : 'default' }}
                                >
                                    {columns.map((column) => {
                                        const value = column.getValue
                                            ? column.getValue(row)
                                            : (row as any)[column.id];
                                        return (
                                            <TableCell key={column.id} align={column.align}>
                                                {column.format ? column.format(value, row) : value}
                                            </TableCell>
                                        );
                                    })}
                                    {actions.length > 0 && (
                                        <TableCell align="center">
                                            <Box display="flex" gap={0.5} justifyContent="center">
                                                {actions.map((action, actionIndex) => (
                                                    <Tooltip key={actionIndex} title={action.label}>
                                                        <IconButton
                                                            size="small"
                                                            color={action.color || 'default'}
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                action.onClick(row);
                                                            }}
                                                        >
                                                            {action.icon}
                                                        </IconButton>
                                                    </Tooltip>
                                                ))}
                                            </Box>
                                        </TableCell>
                                    )}
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={rowsPerPageOptions}
                component="div"
                count={data.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                labelRowsPerPage="Filas por página:"
                labelDisplayedRows={({ from, to, count }) => `${from}-${to} de ${count}`}
            />
        </Paper>
    );
}

export default DataTable;
