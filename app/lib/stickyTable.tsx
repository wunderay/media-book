import { Paper, TableContainer, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";
import { Album, Tag, Photo } from "../generated/prisma/client";

export interface Column {
    id: 'name' | 'description' | 'count';
    label: string;
    minWidth?: number;
    align?: 'right';
    format?: (value: number) => string;
}

const defaultColumns: readonly Column[] = [
    { id: 'name', label: "Name", minWidth: 170 },
    { id: 'description', label: "Description", minWidth: 170 },
]

interface props {
    columns?: Column[]
    rows: (Album | Tag)[]
}

export default async function StickyTable(props: props) {
    const columns = props.columns ? props.columns : defaultColumns

    return <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 440 }}>
            <Table stickyHeader aria-label="sticky table">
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
                    </TableRow>
                </TableHead>
                <TableBody>
                    {props.rows
                        .map((row) => {
                            return (
                                <TableRow hover role="checkbox" tabIndex={-1} key={row.id}>
                                    {columns.map((column) => {
                                        const value = row[column.id];
                                        return (
                                            <TableCell key={column.id} align={column.align}>
                                                {column.format && typeof value === 'number'
                                                    ? column.format(value)
                                                    : value}
                                            </TableCell>
                                        );
                                    })}
                                </TableRow>
                            );
                        })}
                </TableBody>
            </Table>
        </TableContainer>
    </Paper>
}