import React from "react";
import { DataGridComponentProps } from "../../types";
import { DataGrid, } from '@mui/x-data-grid';
import { getColumns } from "./columns";



export const DataGridComponent: React.FC<DataGridComponentProps> = (props) => {
  const { ops, checkins, onToggle } = props;
  const columns = getColumns(checkins, onToggle);


  const opsWithComputed = ops.map(op => ({
    ...op,
    name: `${op.firstName} ${op.lastName}`,
    endorsementsText: op.endorsements.join(', '),
  }));


    return (
      <DataGrid columns={columns} rows={opsWithComputed} hideFooter autoHeight  />
    )
}