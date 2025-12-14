import { Operator } from "../../types";
import { Switch } from "@mui/material";
import { GridColDef } from "@mui/x-data-grid";

export const getColumns = (
    checkins: Record<string, "in" | "out">,
    onToggle: (id: string, checked: boolean) => void
): GridColDef<Operator>[] => [
        {
            field: "name",
            headerName: "Operator",
            width: 300,
            sortable: true,
            sortingOrder: ["asc", "desc"],
            sortComparator: (a, b) => String(a ?? "").localeCompare(String(b ?? "")),
        },
        {
            field: "opsCompleted",
            headerName: "Ops Completed",
            width: 180,
            type: "number",
            sortable: true,
            sortingOrder: ["asc", "desc"],
        },
        {
            field: "reliability",
            headerName: "Reliability",
            width: 180,
            type: "number",
            sortable: true,
            sortingOrder: ["asc", "desc"],
            renderCell: (params: { row: Operator }) => {
                const value = params.row?.reliability ?? 0;
                return <span>{Math.round(value * 100)}%</span>;
            },
        },
        {
            field: "endorsements",
            headerName: "Endorsements",
            width: 450,
            sortable: true,
            sortingOrder: ["asc", "desc"],
            renderCell: (params: { row: Operator }) => (
                <span>{(params.row.endorsements ?? []).join(", ")}</span>
            ),
            sortComparator: (a, b) => {
                const A = Array.isArray(a) ? a.join(", ") : String(a ?? "");
                const B = Array.isArray(b) ? b.join(", ") : String(b ?? "");
                return A.localeCompare(B);
            },
        },
        {
            field: "checkin",
            headerName: "Checked In",
            width: 140,
            renderCell: (params: { row: Operator }) => {
                const id = String(params.row.id);
                const checked = checkins[id] === "in";
                return (
                    <Switch
                        checked={checked}
                        onChange={(e) => onToggle(id, e.target.checked)}
                        color="primary"
                    />
                );
            },
            sortable: false,
            filterable: false,
        },
  ];