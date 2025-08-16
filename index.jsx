'use client';
import React, { useState, StrictMode, useCallback, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);

// for actual JSON with employees
// const GRID1_ROW_DATA = [
// ];

const rowNumberColumn = {
  headerName: '#', // The header text for the column
  valueGetter: 'node.rowIndex + 1', // This is the magic: get 0-based index and add 1
  width: 70, // Set a reasonable width for the column
  sortable: false, // Row numbers shouldn't be sortable
  filter: false, // Row numbers shouldn't be filterable
  suppressMenu: true, // Hide the column menu (no useful options for a row number)
  resizable: false, // Prevent resizing this column
  cellClass: 'ag-header-cell-label', // Optional: Add a class for custom styling
  pinned: 'left'
};

const Grid1 = ({ onSelectionChange }) => {
  const [gridApi, setGridApi] = useState(null);

//  const [rowData] = useState(GRID1_ROW_DATA); // Actual JSON employee list

  const [rowData] = useState([

    { Sorters: "Екатерина Белова" },
    { Sorters: "Самира Мусаева" },
    { Sorters: "Иван Ковалев" },
    { Sorters: "Наиля Алиева" },
    { Sorters: "Ольга Орлова" },
    { Sorters: "Заур Гаджиев" },
    { Sorters: "Мария Михайлова" },
    { Sorters: "Лейла Исмаилова" },
    { Sorters: "Светлана Егорова" },
    { Sorters: "Фатима Магомедова" },
    { Sorters: "Виктория Федорова" },
    { Sorters: "Вахтанг Беридзе" },
    { Sorters: "Андрей Андреев" },
    { Sorters: "Аслан Шамилев" },
    { Sorters: "Сергей Петров" },
    { Sorters: "Хадижа Курбанова" },
    { Sorters: "Дмитрий Захаров" },
    { Sorters: "Амина Абдуллаева" },
    { Sorters: "Николай Новиков" },
    { Sorters: "Рамзан Кадыров" },
    { Sorters: "Михаил Кузнецов" },
    { Sorters: "Мадина Дадаева" },
    { Sorters: "Алексей Волков" },
    { Sorters: "Артур Саркисян" },
    { Sorters: "Владимир Тихомиров" },
    { Sorters: "Тимур Гамзатов" },
    { Sorters: "Анна Лебедева" },
    { Sorters: "Мурад Сулейманов" },
    { Sorters: "Татьяна Соколова" },
    { Sorters: "Магомед Умаров" },
    { Sorters: "Александр Васильев" },
    { Sorters: "Руслан Ахмедов" },
    { Sorters: "Наталья Попова" },
    { Sorters: "Шамиль Атаев" },
    { Sorters: "Елена Морозова" },
    { Sorters: "Залина Цароева" }
  ]);

  // Column Definitions for Grid 1
  const [colDefs] = useState([
    
	{
      field: "Sorters",
	  headerName: "Сортировищики",
      flex: 1,
	filter: true,
    },
  ]);

  const defaultColDef = {
    flex: 1,
    minWidth: 100,
    resizable: false,
  };

  // Called when the grid is ready. Store the API for later use.
  const onGridReady = useCallback((params) => {
    setGridApi(params.api);
  }, []);

  // Handle row click to toggle selection
  const onRowClicked = useCallback((event) => {
    if (event.node) {
      // Toggle selection for the clicked row
      event.node.setSelected(!event.node.isSelected());
    }
  }, []);

  // Handle selection change event
  const onSelectionChanged = useCallback(() => {
    if (gridApi) {
      const selectedRows = gridApi.getSelectedRows();
      // Call the prop function to update the parent's state
      onSelectionChange(selectedRows);
    }
  }, [gridApi, onSelectionChange]);

  return (
    <div  
	className="ag-theme-alpine"
	style={{
      width: '45%', margin: '10px', flex: '1',
      paddingBottom: '10px', paddingRight: '10px', paddingLeft: '10px',
      border: '1px solid #ccc', borderRadius: '10px', backgroundColor: '#DEDEDE', boxShadow: '0 6px 8px rgba(0, 0, 0, 0.3)'

    }}>

      <h2 style={{ textAlign: 'center', color: '#666666' }}>Подбор</h2>
      <AgGridReact
        rowData={rowData}
        columnDefs={colDefs}
        defaultColDef={defaultColDef}
        onGridReady={onGridReady}
        rowSelection="multiple" // Enable multiple row selection
        suppressRowClickSelection={true} // Important: Prevent default row click behavior (allows manual toggle via onRowClicked)
        onRowClicked={onRowClicked} // Custom row click handler to toggle selection
        onSelectionChanged={onSelectionChanged} // Event fired when selection changes
        domLayout='autoHeight' // Adjusts height to content, making it easier to see both grids
      />
    </div>
  );
};

const Grid2 = ({ rowData }) => {
	
    const [gridApi, setGridApi] = useState(null);
	
    const [displayName, setDisplayName] = useState(null);
	useEffect(() => {
    // Access the global variable injected by Nginx
    const rawUsername = window.nginxUser;

    if (rawUsername) {
      let resolvedName = rawUsername;
      if (rawUsername === 'test') {
        resolvedName = 'Иванов И.О.';
      }
      setDisplayName(resolvedName);
    } else {
      setDisplayName('Guest');
      console.warn('window.nginxUser not found. Running in development or without Nginx.');
    }
  }, []);

   const getFormattedDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getInitialTimePeriod = () => {
    const currentHour = new Date().getHours();
    // Define "День" as 11:00 to 22:59
    // Define "Ночь" as 23:00 to 10:59 (next day)
    if (currentHour >= 11 && currentHour < 23) {
      return 'День';
    } else {
      return 'Ночь';
    }
  };

  const [date, setDate] = useState(getFormattedDate());
  const [timePeriod, setTimePeriod] = useState(getInitialTimePeriod());

  const onGridReady = useCallback((params) => {
      setGridApi(params.api);
  }, []);

  
  
  const colDefs = [
	rowNumberColumn,
    {
      field: "Sorters",
	  flex: 6,
      resizable: false,
	  headerName: "Состав" 
    },
	{
      field: "valuable",
	  flex: 1,
      headerName: "Ценные",
	  type: 'numericColumn',
	  editable: true,
	  resizable: false,
	  valueParser: params => Number(params.newValue)
    },
	{
      field: "regular",
	  flex: 1,
      headerName: "Обычные",
	  type: 'numericColumn',
	  editable: true,
	  resizable: false,
	  valueParser: params => Number(params.newValue)
    },
    {
      field: "sum",
	  flex: 1,
	  resizable: false,
	  headerName: "Сумма",
      valueGetter: params => {
        const valuable = Number(params.data.valuable) || 0; // Get 'valuable' (default to 0 if not a number)
        const regular = Number(params.data.regular) || 0;   // Get 'regular' (default to 0 if not a number)
        return valuable + regular;
      },
	},
	    {
      field: "coefficient", 
      headerName: "Коэф.",
	  hide: true,
      flex: 1,
      type: 'numericColumn',
      valueGetter: params => {
        // Access 'valuable' and 'regular' from the row data (params.data)
        // Use || 0 to handle cases where 'valuable' or 'regular' might be undefined or null
        const valuable = params.data.valuable || 0;
        const regular = params.data.regular || 0;
        return (valuable * 1) + (regular * 0.08);
      },
      valueFormatter: params => {
      // Display the result with 2 decimal places
        if (typeof params.value === 'number') {
          return params.value.toFixed(2);
        }
        return ''; // Default for non-numeric values
      },
      editable: false,
	  },

// Added fields for CSV export
	    {
            headerName: "Бригадир",
            valueGetter: () => displayName,
            hide: true,
            sortable: false,
            filter: false,
            field: 'brigadirName'
        },
        {
            headerName: "Дата",
            valueGetter: () => date,
            hide: true,
            sortable: false,
            filter: false,
            field: 'exportDate'
        },
        {
            headerName: "Период",
            valueGetter: () => timePeriod,
            hide: true,
            sortable: false,
            filter: false,
            field: 'exportTimePeriod'
        },
  ];

  const defaultColDef = {
    flex: 1,
    minWidth: 100,
    resizable: true,
  };

  const onDownloadCSV = useCallback(() => {
        if (gridApi) {
            const params = {
                // Name of the downloaded file
                fileName: `Смена_${timePeriod}_${date}_${displayName}.csv`,
                // Specify which columns to include in the CSV.
                // This is crucial to include hidden columns (`hide: true`).
                columnKeys: [
                    "Sorters",
                    "valuable",
                    "regular",
                    "sum",
                    "coefficient",
                    "brigadirName", // Use the field name we defined
                    "exportDate",   // Use the field name we defined
                    "exportTimePeriod" // Use the field name we defined
                ],
            };
            gridApi.exportDataAsCsv(params);
        }
  }, [gridApi, displayName, date, timePeriod]); // Dependencies for useCallback


  return (
	
	<>
		            <style>
                {`
				.agCustom .ag-header-cell {
						--ag-header-column-separator-color: #ccc !important;
						border-bottom: 1px solid var(--ag-header-cell-horizontal-border-color, #ccc);
}
                .agCustom {
                    --ag-header-background-color: #EAF4FF !important;
                    --ag-header-text-color: #666666 !important;
                    --ag-font-size: 16px !important;

                    /* For stubborn variables, re-apply the style to the element */
                    --ag-cell-horizontal-border-color: #black;
                    --ag-header-column-separator-color: #black;
                    --ag-column-border-color: #black;
                }

                /* For vertical lines, you must target the cell borders directly */
                .agCustom .ag-cell {
                    border-right-color: #EAF4FF !important;
                }

                /* For row lines, target the row and cell borders */
                .agCustom .ag-row {
                    border-bottom-color: #EAF4FF !important;
                }
                
                /* This is a general rule for horizontal and vertical lines in the entire grid */
                .agCustom .ag-grid-row,
                .agCustom .ag-cell-with-border {
                    border-color: #EAF4FF !important;
                }
                `}
            </style>
		<div
			  className="agCustom"
			  style={{
				width: '45%',
				margin: '10px',
				flex: '3',
				'--ag-header-background-color': '#F0F8FF',
				'--ag-header-text-color': '#666666',
				'--ag-font-size': '16px',
				'--ag-cell-horizontal-border-color': '#EAF4FF',
				'--ag-header-column-separator-color': '#EAF4FF',
				'--ag-header-font-size': '17px',
				'--ag-column-border-color': '#EAF4FF',
				'--ag-grid-lines-vertical': 'true',
				'--ag-column-border-color': '#EAF4FF',
				paddingRight: '10px',
				paddingBottom: '10px',
				paddingLeft: '10px',
				borderRadius: '10px',
				backgroundColor: '#EAF4FF',
				boxShadow: '0 6px 8px rgba(0, 0, 0, 0.3)',

				display: 'grid',
				gridTemplateColumns: '3fr 1fr',
				gap: '10px',
				minHeight: '200px', 
			  }}
			> 
				
				<p style={{ gridArea: '1 / 1', display: 'block', paddingTop: '5px' }}>
					
					<input
					style={{ fontSize: '18px' }}
					id="date-input"
					type="date" // This provides a native date picker
					value={date}
					onChange={(e) => setDate(e.target.value)}
					/>
				  <select
					style={{ fontSize: '20px', marginLeft: '5px' }}
					id="time-period-select"
					value={timePeriod}
					onChange={(e) => setTimePeriod(e.target.value)}
				  >
					<option value="День">День</option>
					<option value="Ночь">Ночь</option>
				  </select>
				  
				</p>

			  <p
				style={{
				  fontSize: '18px',
				  textAlign: 'right',
				  color: '#4A90E2',
				  paddingTop: '25px',
				  paddingRight: '10px',
				  gridArea: '1 / 2',
				}}
			  >
				Бригадир {displayName}
			  </p>

			  <div
				style={{
				  gridArea: '2 / 1',
				  height: '100%', // Make sure the grid fills its allocated cell
				  width: '100%'
				  // minWidth: '300px' // Grid has a minimum width
				}}
			  >
				<AgGridReact
				  rowData={rowData}
				  columnDefs={colDefs}
				  defaultColDef={defaultColDef}
				  onGridReady={onGridReady}
				  // CRITICAL CHANGE: Use 'normal' domLayout and manage height via CSS
				  domLayout="autoHeight"
				  style={{ height: '100%' }} // AG Grid itself should fill its container
				/>
			  </div>

			<div
				  style={{
					gridArea: '2 / 2',
					placeSelf: 'start',
					padding: '20px',
					borderRadius: '12px',
					backgroundColor: '#F5F5F5',
					border: '1px solid #E0E0E0',
					boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
				  }}
				>
				  <p style={{ color: '#333', margin: '0 0 15px 0', fontSize: '18px', fontWeight: 'bold' }}>
					Результаты смены
				  </p>
				<button
				  style={{
					borderRadius: '8px',
					fontSize: '16px',
					padding: '12px 24px',
					backgroundColor: '#4CAF50',
					color: 'white',
					border: 'none',
					cursor: 'pointer',
					transition: 'background-color 0.3s ease, transform 0.1s ease',
				  }}
				  onMouseOver={(e) => {
					e.currentTarget.style.backgroundColor = '#32E33C';
					e.currentTarget.style.transform = 'translateY(-2px)';
				  }}
				  onMouseOut={(e) => {
					e.currentTarget.style.backgroundColor = '#43BA48';
					e.currentTarget.style.transform = 'translateY(0)';
				  }}
				  onMouseDown={(e) => {
					e.currentTarget.style.backgroundColor = '#29862E';
					e.currentTarget.style.transform = 'translateY(2px)';
				  }}
				  onMouseUp={(e) => {
					e.currentTarget.style.backgroundColor = '#32E33C'; // Revert to hover color
					e.currentTarget.style.transform = 'translateY(-2px)'; // Revert to hover transform
				  }}
				  onClick={onDownloadCSV}
				>
				  Выгрузить
				</button>
			</div>
		</div>
	</>
  );
};

const App = () => {
  const [selectedRowsFromGrid1, setSelectedRowsFromGrid1] = useState([]);

  // Callback function passed to Grid1 to update selected rows
  const handleGrid1SelectionChange = useCallback((newSelection) => {
    // Map selected rows from Grid1 to the structure expected by Grid2
    // It's crucial to initialize 'valuable' and 'regular' to 0 or null
    // so AG Grid knows these properties exist for editing.
    const newRowData = newSelection.map(row => ({
        Sorters: row.Sorters,
        valuable: null, // User will fill this in Grid2
        regular: null,  // User will fill this in Grid2
    }));
    setSelectedRowsFromGrid1(newRowData);
  }, []);

  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', padding: '20px', alignItems: 'flex-start' }}>
      {/* Grid2 is rendered first as per your original App component */}
      <Grid2 rowData={selectedRowsFromGrid1} />
      <Grid1 onSelectionChange={handleGrid1SelectionChange} />
    </div>
  );
};

// Render the App component into the root
const root = createRoot(document.getElementById("root1")); // Assuming your root element id is "root"
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);