"use client";

import React, { useMemo, useRef, useCallback, useState, useEffect } from "react";
import { AgGridReact } from "ag-grid-react";
import { ColDef, GridReadyEvent, CellStyle } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import {
  MoreVertical,
  SlidersHorizontal,
  ArrowUp,
  ArrowDown,
  Maximize2,
  Columns3,
  RotateCcw,
} from "lucide-react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Sequence } from "@/lib/dummy-data";

interface SequencesTableProps {
  data: Sequence[];
}

const SequencesTable = ({ data }: SequencesTableProps) => {
  const gridRef = useRef<AgGridReact>(null);
  const router = useRouter();

  const [menuInfo, setMenuInfo] = useState<{ x: number; y: number; colId: string } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuInfo(null);
      }
    };
    if (menuInfo) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuInfo]);

  const handleMenuOpen = (e: React.MouseEvent, colId: string) => {
    e.stopPropagation();
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    setMenuInfo({
      x: rect.right - 180,
      y: rect.bottom + 4,
      colId,
    });
  };

  const handleMenuAction = (action: string) => {
    if (!menuInfo || !gridRef.current) return;
    const api = gridRef.current.api;
    const colApi = gridRef.current.columnApi;
    const col = colApi.getColumn(menuInfo.colId);
    if (!col) return;

    switch (action) {
      case "sortAsc":
        api.applyColumnState({ state: [{ colId: col.getColId(), sort: "asc" }], defaultState: { sort: null } });
        break;
      case "sortDesc":
        api.applyColumnState({ state: [{ colId: col.getColId(), sort: "desc" }], defaultState: { sort: null } });
        break;
      case "autoSize":
        colApi.autoSizeColumn(col);
        break;
      case "autoSizeAll":
        const allCols = colApi.getColumns() || [];
        colApi.autoSizeColumns(allCols);
        break;
      case "reset":
        colApi.resetColumnState();
        break;
    }
    setMenuInfo(null);
  };

  const StatusCellRenderer = (props: any) => {
    const statusColors: Record<string, string> = {
      Drafted: "bg-zinc-500",
      Active: "bg-green-500",
      Paused: "bg-yellow-500",
    };
    return (
      <div className="flex items-center gap-2 h-full">
        <div className={`h-1.5 w-1.5 rounded-full ${statusColors[props.value] || "bg-zinc-500"}`} />
        <span className="text-sm text-zinc-400">{props.value}</span>
      </div>
    );
  };

  const NameCellRenderer = (props: any) => (
    <span
      className="text-sm font-normal text-[#a855f7] cursor-pointer hover:underline"
      onClick={() => router.push(`/sequences/${props.data.id}`)}
    >
      {props.value}
    </span>
  );

  const HeaderComponent = (props: any) => (
    <div className="flex items-center justify-between w-full h-full pr-2 relative">
      <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider">
        {props.displayName}
      </span>
      <div className="flex gap-1 pl-2">
        <SlidersHorizontal className="h-3 w-3 text-zinc-600" />
        <button
          onClick={(e) => handleMenuOpen(e, props.column.colId)}
          className="p-0 m-0 hover:opacity-80"
        >
          <MoreVertical className="h-3 w-3 text-zinc-600" />
        </button>
      </div>
    </div>
  );

  const columnDefs: ColDef[] = useMemo(
    () => [
      {
        field: "name",
        headerName: "NAME",
        flex: 2.5,
        cellRenderer: NameCellRenderer,
        sortable: true,
        resizable: false,
        headerComponent: HeaderComponent,
        cellStyle: {
          display: "flex",
          alignItems: "center",
          paddingLeft: "24px",
        } as CellStyle,
        headerClass: "custom-header",
      },
      {
        field: "owner",
        headerName: "OWNER",
        flex: 1,
        sortable: true,
        resizable: false,
        headerComponent: HeaderComponent,
        cellStyle: {
          display: "flex",
          alignItems: "center",
          color: "#a1a1aa",
          fontSize: "0.875rem",
        } as CellStyle,
        headerClass: "custom-header",
      },
      {
        field: "mailboxes",
        headerName: "MAILBOXES",
        flex: 1,
        sortable: true,
        resizable: false,
        headerComponent: HeaderComponent,
        cellStyle: {
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          color: "#a1a1aa",
          fontSize: "0.875rem",
        } as CellStyle,
        headerClass: "custom-header",
      },
      {
        field: "contacts",
        headerName: "CONTACTS",
        flex: 1,
        sortable: true,
        resizable: false,
        headerComponent: HeaderComponent,
        cellStyle: {
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          color: "#a1a1aa",
          fontSize: "0.875rem",
        } as CellStyle,
        headerClass: "custom-header",
      },
      {
        field: "steps",
        headerName: "STEPS",
        flex: 0.8,
        sortable: true,
        resizable: false,
        headerComponent: HeaderComponent,
        cellStyle: {
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          color: "#a1a1aa",
          fontSize: "0.875rem",
        } as CellStyle,
        headerClass: "custom-header",
      },
      {
        field: "status",
        headerName: "STATUS",
        flex: 1.2,
        cellRenderer: StatusCellRenderer,
        sortable: true,
        resizable: false,
        headerComponent: HeaderComponent,
        cellStyle: {
          display: "flex",
          alignItems: "center",
        } as CellStyle,
        headerClass: "custom-header",
      },
      {
        field: "actions",
        headerName: "",
        width: 100,
        sortable: false,
        resizable: false,
        suppressMenu: true,
        headerComponent: HeaderComponent,
        cellRenderer: () => (
          <div className="flex items-center justify-center h-full">
            <button className="p-1.5 hover:bg-zinc-800 rounded transition-colors">
              <MoreVertical className="h-4 w-4 text-zinc-500" />
            </button>
          </div>
        ),
        cellStyle: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        } as CellStyle,
        headerClass: "custom-header",
      },
    ],
    [router]
  );

  const defaultColDef = useMemo(() => ({ sortable: true, resizable: false }), []);
  const onGridReady = useCallback((params: GridReadyEvent) => params.api.sizeColumnsToFit(), []);

  const menuItems = [
    { label: "Sort Ascending", icon: <ArrowUp className="w-4 h-4" />, action: "sortAsc" },
    { label: "Sort Descending", icon: <ArrowDown className="w-4 h-4" />, action: "sortDesc" },
    { label: "Autosize This Column", icon: <Maximize2 className="w-4 h-4" />, action: "autoSize" },
    { label: "Autosize All Columns", icon: <Columns3 className="w-4 h-4" />, action: "autoSizeAll" },
    { label: "Reset Columns", icon: <RotateCcw className="w-4 h-4" />, action: "reset" },
  ];

  return (
    <div className="flex flex-col h-full bg-[#0a0a0f] relative">
      <div className="flex-1 ag-theme-alpine-dark">
        <AgGridReact
          ref={gridRef}
          rowData={data}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          onGridReady={onGridReady}
          rowHeight={48}
          headerHeight={44}
          animateRows
          domLayout="normal"
          suppressCellFocus
          pagination
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 20, 50, 100]}
        />
      </div>

      {menuInfo &&
        createPortal(
          <div
            ref={menuRef}
            className="absolute bg-[#111] border border-zinc-700 rounded-md shadow-lg text-sm py-1 z-[9999] w-48"
            style={{ position: "fixed", top: menuInfo.y, left: menuInfo.x }}
          >
            {menuItems.map((item) => (
              <div
                key={item.action}
                onClick={() => handleMenuAction(item.action)}
                className="flex items-center gap-2 px-3 py-2 hover:bg-zinc-800 cursor-pointer text-zinc-300"
              >
                <span className="text-zinc-400">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>,
          document.body
        )}
    </div>
  );
};

export default SequencesTable;
