import {
    DataGrid,
    Toolbar,
    ToolbarButton,
    ColumnsPanelTrigger,
    FilterPanelTrigger,
    ExportCsv,
    QuickFilter,
} from "@mui/x-data-grid";

function CustomToolbar() {
    return (
        <Toolbar>
            <ColumnsPanelTrigger render={<ToolbarButton />} />
            <FilterPanelTrigger render={<ToolbarButton />} />
            <ExportCsv render={<ToolbarButton />} />
            <QuickFilter />
        </Toolbar>
    );
}
export default CustomToolbar;