export default {
  editor: { label: { en: "Estimate Line Items" } },
  triggerEvents: [
    { name: "cellChange", label: { en: "On cell value changed" }, event: { rowIndex: 0, key: "", value: "", row: {}, rows: [] } },
    { name: "addRow", label: { en: "On add row" }, event: { row: {} } },
    { name: "addInvalid", label: { en: "On add blocked (required missing)" }, event: { missing: [] } },
    { name: "addNew", label: { en: "On “Add New” click" }, event: {} },
    { name: "buildWithAi", label: { en: "On “Build with AI” click" }, event: {} },
    { name: "attachmentClick", label: { en: "On attachment thumbnail click" }, event: { index: 0, key: "", url: "", name: "", attachment: {}, attachments: [], row: {} } },
    { name: "view", label: { en: "On row action (view)" }, event: { index: 0, row: {} } },
    { name: "sortChange", label: { en: "On sort changed" }, event: { key: "", dir: "" } },
    { name: "filterChange", label: { en: "On filter changed" }, event: { filters: {} } },
    { name: "pageChange", label: { en: "On page changed" }, event: { page: 1 } },
    { name: "reorder", label: { en: "On rows reordered" }, event: { from: 0, to: 0, ids: [], rows: [] } },
    { name: "optionSelect", label: { en: "On dropdown select (e.g. category → price guide)" }, event: { key: "", value: "", label: "", context: "", rowIndex: -1, row: {} } },
    { name: "search", label: { en: "On search" }, event: { query: "" } },
  ],
  properties: {
    title: { label: { en: "Title" }, type: "Text", defaultValue: "Estimate Line Items", bindable: true },
    subtitle: { label: { en: "Subtitle" }, type: "Text", defaultValue: "Build the estimate — quantities, pricing, and attachments", bindable: true },
    itemsLabel: { label: { en: "Count label" }, type: "Text", defaultValue: "Items", bindable: true },
    currency: { label: { en: "Currency code" }, type: "Text", defaultValue: "USD", bindable: true },

    // ---- data ----
    items: {
      label: { en: "Rows (collection)" }, type: "Array", bindable: true,
      // Accepts a plain array OR a WeWeb collection { data: [...] }.
      // Sample below mirrors the Airtable "Line Items" collection field names.
      defaultValue: [
        {
          "Task Number": 1, Category: ["recMdPX9UQl8RW9mo"], Description: "Kitchen & Bathroom Repairs — remove and replace old grout and caulking from kitchen cabinets and both bathrooms.",
          "Name (from Locations)": ["Master Bath"], assignee_from_tracker: ["recVendorExample1"], vendor_name: ["Sarat Painting and Renovation LLC"], note: "Client approved scope",
          Quantity: 1, "Unit Retail": 809.33, Retail: 809.33, "Labor Cost": 120, "Material Cost": 60, margin: 0.42, hide_from_estimate: false, "Client Approved": true,
          "Before Photos": [
            { id: "att1", url: "https://picsum.photos/seed/estimate1/400/300", filename: "before-kitchen.jpg", type: "image/jpeg", thumbnails: { small: { url: "https://picsum.photos/seed/estimate1/64/64" } } },
            { id: "att2", url: "https://picsum.photos/seed/estimate2/400/300", filename: "before-bath.jpg", type: "image/jpeg", thumbnails: { small: { url: "https://picsum.photos/seed/estimate2/64/64" } } },
          ],
          id: "recEstimateExample1",
        },
        {
          "Task Number": 2, Category: ["recGDc38vE0tY4gL5"], Description: "0301 - Install/Replace [white] refrigerator with icemaker incl. new water line",
          "Name (from Locations)": ["Kitchen"], assignee_from_tracker: ["recVendorExample2"], vendor_name: ["HDN House Renovation Inc"], note: "",
          Quantity: 1, "Unit Retail": 1090, Retail: 1090, "Labor Cost": 0, "Material Cost": 915, margin: 0.16, hide_from_estimate: true, "Client Approved": false,
          "Before Photos": [
            { id: "att3", url: "https://example.com/specs/fridge-spec.pdf", filename: "fridge-spec.pdf", type: "application/pdf" },
          ],
          id: "recEstimateExample2",
        },
      ],
    },

    // ---- columns ----
    // This is the "grid view" config: add an item, set `key` to the EXACT field
    // name from your collection, then pick a `type`. Leave the whole array empty
    // to auto-generate columns from the data. Per-column options:
    //   key (required)     field name, e.g. "Unit Retail" or "Category"
    //   label              header text (defaults to a humanized key)
    //   type               text | number | currency | percent | date | status
    //                      | boolean | attachments
    //   options (array)    static DROPDOWN values (strings, or {label,value} objects)
    //   optionsKey         name of a list in "Option sources" (bind a collection)
    //   optionLabel        field shown in the dropdown   (e.g. "name")
    //   optionValue        field stored / emitted        (e.g. "airtable_record_id")
    //   scale (number)     multiply before display — margin stored as 1.13 → scale 100 → "113%"
    //   multiline (bool)   edit in an auto-growing textarea (new lines with Enter)
    //   editable / addable false to lock a column from inline edit / the add form
    //   required (bool)    add form won't submit until this field has a value
    //   searchable (bool)  render the add-form dropdown as a searchable combobox
    //   filterable / sortable / hidden / total   booleans
    //   addOrder (number)  position on the ADD FORM only (grid order unchanged)
    //   width (px) · align (auto|left|center|right) · prefix · suffix · decimals
    //
    //   type "attachments" renders small thumbnail icons (image previews, or a
    //   file icon for non-images), capped by "Max attachment thumbnails". Clicking
    //   a thumbnail (or the "+N" more chip) fires the "attachmentClick" trigger.
    columns: {
      label: { en: "Columns (blank = auto)" }, type: "Array", bindable: true, section: "settings",
      defaultValue: [
        // Task # is editable inline, but not entered on the add form.
        // Hidden for the "no task/location/note" LOB.
        { key: "Task Number", label: "Task #", type: "number", width: 70, addable: false, hideForLob: ["f38a8ca9-206c-47d3-b5f5-a2b18978ca4a"] },
        { key: "Category", label: "Category", type: "text", optionsKey: "categories", optionLabel: "name", optionValue: "airtable_record_id", addable: true, emitOnSelect: true, required: true },
        { key: "Name (from Locations)", label: "Location", type: "text", editable: false, hideForLob: ["f38a8ca9-206c-47d3-b5f5-a2b18978ca4a"] },
        {
          key: "Description", label: "Description", type: "text", multiline: true, width: 560,
          // In the ADD form, this field becomes a searchable price-guide picker.
          // Selecting an item fills the row via `map` (rowField: priceGuideField).
          picker: {
            sourceKey: "priceGuide",         // list in "Picker sources"
            labelField: "description",        // text shown in the dropdown
            iconField: "category.icon",       // little image shown (dot path OK)
            hintField: "retail",              // right-aligned price hint
            searchFields: ["description"],    // fields matched against typed text
            categoryKey: "Category",          // filter items by the row's selected category…
            itemCategoryField: "category.airtable_record_id", // …matched against this on each item
            map: { "Description": "description", "Unit Retail": "retail", "Labor Cost": "labor", "Material Cost": "material" },
          },
        },
        { key: "Quantity", label: "Qty", type: "number", width: 70, addDefault: 1 },
        { key: "note", label: "Note", type: "text", multiline: true, hideForLob: ["f38a8ca9-206c-47d3-b5f5-a2b18978ca4a"] },
        // Unit Retail shows for ALL lines of business on the estimate grid.
        // Required on the add form (row can't be added without it).
        { key: "Unit Retail", label: "Unit Retail", type: "currency", required: true },
        // Retail is COMPUTED (Qty × Unit Retail) — read-only in the grid and on the form.
        { key: "Retail", label: "Retail", type: "currency", total: true, editable: false, addable: true, compute: { op: "product", keys: ["Quantity", "Unit Retail"] } },
        // Vendor — dropdown on the add form. Bind your vendors collection to the
        // dedicated "Vendor options (bind)" property below (records shaped
        // { Name, id }). Stores the record id; the grid shows the matching Name.
        // Grid cell displays `vendor_name` from the row (displayKey); the add
        // form still emits the selected vendor id under `assignee_from_tracker`.
        { key: "assignee_from_tracker", label: "Vendor", type: "text", displayKey: "vendor_name", editable: false, addable: true, optionsProp: "vendorOptions", optionLabel: "Name", optionValue: "id", emitOnSelect: true, addOrder: 999, searchable: true },
        { key: "Labor Cost", label: "Labor", type: "currency", total: true },
        { key: "Material Cost", label: "Material", type: "currency", total: true },
        { key: "margin", label: "Margin", type: "percent", scale: 100, editable: false },
        { key: "Client Approved", label: "Approved", type: "boolean", addable: false },
        // Boolean flag — toggle inline by clicking the cell. Not on the add form.
        { key: "hide_from_estimate", label: "Hide from Estimate", type: "boolean", width: 130, addable: false },
        // Attachment thumbnails (read-only) — capped by "Max attachment thumbnails".
        // Bound to the Airtable "Before Photos" attachment field.
        { key: "Before Photos", label: "Before Photos", type: "attachments", editable: false, addable: false, sortable: false, filterable: false },
      ],
    },

    // ---- dynamic dropdown sources ----
    // Each entry is { key, options } where `key` is referenced by a column's
    // `optionsKey` and `options` is an array (or collection) of option objects.
    // Named option lists shared by columns that use `optionsKey`. (The Vendor
    // dropdown does NOT use this — it has its own "Vendor options (bind)" field.)
    // To bind, bind the WHOLE array, e.g.:
    //   [ { key: "categories", options: collections['8ab54c0b-...']?.['data'] } ]
    // then a column references it via optionsKey:"categories" (+ optionLabel/optionValue).
    optionSources: {
      label: { en: "Option sources (bind)" }, type: "Array", bindable: true, section: "settings",
      defaultValue: [
        {
          key: "categories",
          options: [
            { name: "General", airtable_record_id: "recMdPX9UQl8RW9mo" },
            { name: "Appliances", airtable_record_id: "recGDc38vE0tY4gL5" },
            { name: "Plumbing", airtable_record_id: "recPlumbing0001" },
            { name: "Electrical", airtable_record_id: "recElectrical01" },
          ],
        },
      ],
    },

    // ---- vendor dropdown source (its OWN bind field) ----
    // Bind this directly to your vendors collection — records shaped { Name, id }.
    //   e.g. collections['<vendors-collection-id>']?.['data']
    // Accepts a plain array OR a WeWeb collection { data: [...] }. The Vendor
    // column reads it via optionsProp:"vendorOptions" (optionLabel "Name" / optionValue "id").
    vendorOptions: {
      label: { en: "Vendor options (bind)" }, type: "Array", bindable: true, section: "settings",
      defaultValue: [
        { Name: "Segovia Tree Service LLC", id: "recoMczBM47u5gibo" },
        { Name: "A Christian Construction LLC", id: "recRgYcaOiriFPxry" },
        { Name: "A Class Landscape LLC", id: "recAClassLandscape01" },
      ],
    },

    // ---- price-guide (or any) picker sources for the add form ----
    // Bind to your price-guide collection so the Description field becomes a
    // searchable list. Accepts a bare array (single source), a { key: [...] } map,
    // or [{ key, options }] pairs. A column's picker.sourceKey selects which list.
    //   e.g. bind to: collections['<price-guide-id>']?.['data']
    // Each column.picker maps item fields into the new row on select.
    pickerSources: {
      label: { en: "Picker sources (bind)" }, type: "Array", bindable: true, section: "settings",
      defaultValue: [
        { id: 620, description: "0300 - Install/Replace [white] 18cuft top freezer refrigerator (WITHOUT icemaker)", labor: 0, material: 800, retail: 950, airtable_id: "rec22ZO0MFCBpF6Hq", category: { name: "Appliances", airtable_record_id: "recGDc38vE0tY4gL5", icon: "https://iepfgtjizwzbdgxyzaab.supabase.co/storage/v1/object/public/avatars/category_icons/59248849-f07c-4080-96cd-9dcad6d2d63e.png" } },
        { id: 618, description: "0301 - Install/Replace [white] refrigerator with icemaker incl. new water line", labor: 0, material: 915, retail: 1090, airtable_id: "rec0QsaSFHHhA7xQ4", category: { name: "Appliances", airtable_record_id: "recGDc38vE0tY4gL5", icon: "https://iepfgtjizwzbdgxyzaab.supabase.co/storage/v1/object/public/avatars/category_icons/59248849-f07c-4080-96cd-9dcad6d2d63e.png" } },
        { id: 622, description: "0303 - Install/Replace [white] electric range incl. new power cord", labor: 0, material: 600, retail: 699, airtable_id: "recDDvPfEYEQOVlS8", category: { name: "Appliances", airtable_record_id: "recGDc38vE0tY4gL5", icon: "https://iepfgtjizwzbdgxyzaab.supabase.co/storage/v1/object/public/avatars/category_icons/59248849-f07c-4080-96cd-9dcad6d2d63e.png" } },
      ],
    },

    // ---- parent record line-of-business (drives conditional column visibility) ----
    // Bind to the global variable / parent record field holding the LOB id.
    // A column with `showForLob: ["<id>"]` is visible ONLY for those LOBs;
    // a column with `hideForLob: ["<id>"]` is hidden for those LOBs.
    // Ships gated so LOB "f38a8ca9-206c-47d3-b5f5-a2b18978ca4a" hides Task #,
    // Location, and Note. Bind this to the parent record's LOB id.
    lob: { label: { en: "Parent LOB id (bind)" }, type: "Text", defaultValue: "", bindable: true, section: "settings" },

    // ---- attachments ----
    attachmentMax: { label: { en: "Max attachment thumbnails" }, type: "Number", options: { min: 1, max: 12, step: 1 }, defaultValue: 5, bindable: true },

    // ---- search ----
    showSearch: { label: { en: "Show search bar" }, type: "OnOff", defaultValue: true, bindable: true },
    searchPlaceholder: { label: { en: "Search placeholder" }, type: "Text", defaultValue: "Search Items...", bindable: true },
    searchLocal: { label: { en: "Also filter rows locally" }, type: "OnOff", defaultValue: false, bindable: true },
    searchDebounce: { label: { en: "Search debounce (ms)" }, type: "Number", options: { min: 0, max: 2000, step: 50 }, defaultValue: 300, bindable: true },

    // ---- features ----
    editable: { label: { en: "Inline editing" }, type: "OnOff", defaultValue: true, bindable: true },
    reorderable: { label: { en: "Drag to reorder rows" }, type: "OnOff", defaultValue: true, bindable: true },
    pinFirstColumn: { label: { en: "Pin first column (scroll)" }, type: "OnOff", defaultValue: true, bindable: true },
    showFilters: { label: { en: "Enable filters" }, type: "OnOff", defaultValue: true, bindable: true },
    filtersOpen: { label: { en: "Filters open by default" }, type: "OnOff", defaultValue: false, bindable: true },
    showColumnChooser: { label: { en: "Show column chooser" }, type: "OnOff", defaultValue: true, bindable: true },
    showToolbar: { label: { en: "Show toolbar" }, type: "OnOff", defaultValue: true, bindable: true },
    showHeader: { label: { en: "Show header" }, type: "OnOff", defaultValue: true, bindable: true },

    // ---- totals ----
    showTotals: { label: { en: "Show totals row" }, type: "OnOff", defaultValue: true, bindable: true },
    totalsLabel: { label: { en: "Totals label" }, type: "Text", defaultValue: "Total", bindable: true },

    // ---- pagination ----
    paginate: { label: { en: "Paginate" }, type: "OnOff", defaultValue: true, bindable: true },
    pageSize: { label: { en: "Rows per page" }, type: "Number", options: { min: 1, max: 500, step: 1 }, defaultValue: 10, bindable: true },
    pageSizeOptions: { label: { en: "Rows-per-page options" }, type: "Array", defaultValue: [10, 25, 50, 100], bindable: true, section: "settings" },

    // ---- row action ----
    showRowAction: { label: { en: "Show row action button" }, type: "OnOff", defaultValue: false, bindable: true },
    rowActionLabel: { label: { en: "Row action label" }, type: "Text", defaultValue: "View", bindable: true },
    rowActionHeader: { label: { en: "Row action column header" }, type: "Text", defaultValue: "", bindable: true },

    // ---- add-row form (underneath) ----
    showAddForm: { label: { en: "Show add-row form" }, type: "OnOff", defaultValue: true, bindable: true },
    addFormTitle: { label: { en: "Add-form title" }, type: "Text", defaultValue: "Add a row", bindable: true },
    addLabel: { label: { en: "Add button label" }, type: "Text", defaultValue: "Add Item", bindable: true },

    // ---- header buttons ----
    // Count badge (top-right). Turn off to match a buttons-only header.
    showCount: { label: { en: "Show count badge" }, type: "OnOff", defaultValue: true, bindable: true },
    // "Add New" button — use it when the inline add form is hidden and a workflow
    // (e.g. opening a popup) handles adding. Fires "addNew".
    showAddNew: { label: { en: "Show “Add New” button" }, type: "OnOff", defaultValue: false, bindable: true },
    addNewLabel: { label: { en: "“Add New” label" }, type: "Text", defaultValue: "Add New", bindable: true },
    // "Build with AI" button — outlined, sparkle icon. Fires "buildWithAi" so a
    // workflow can kick off AI-assisted line-item generation.
    showBuildAi: { label: { en: "Show “Build with AI” button" }, type: "OnOff", defaultValue: false, bindable: true },
    buildAiLabel: { label: { en: "“Build with AI” label" }, type: "Text", defaultValue: "Build with AI", bindable: true },

    // ---- misc ----
    emptyText: { label: { en: "Empty text" }, type: "Text", defaultValue: "No rows", bindable: true },
    boolTrue: { label: { en: "Boolean true label" }, type: "Text", defaultValue: "Yes", bindable: true },
    boolFalse: { label: { en: "Boolean false label" }, type: "Text", defaultValue: "No", bindable: true },
    wrapText: { label: { en: "Wrap cell text" }, type: "OnOff", defaultValue: true, bindable: true },
    density: {
      label: { en: "Density" }, type: "TextSelect",
      options: { options: [
        { value: "comfortable", label: { en: "Comfortable" } },
        { value: "compact", label: { en: "Compact" } },
      ] }, defaultValue: "comfortable", bindable: true,
    },

    // ---- theme ----
    primaryColor: { label: { en: "Primary color" }, type: "Color", defaultValue: "#10b981", bindable: true },
    accentColor: { label: { en: "Accent color" }, type: "Color", defaultValue: "#6366f1", bindable: true },
    darkMode: {
      label: { en: "Theme mode" }, type: "TextSelect",
      options: { options: [
        { value: "auto", label: { en: "Auto (system)" } },
        { value: "light", label: { en: "Light" } },
        { value: "dark", label: { en: "Dark" } },
      ] }, defaultValue: "auto", bindable: true,
    },
    radius: { label: { en: "Corner radius (px)" }, type: "Number", options: { min: 0, max: 32, step: 1 }, defaultValue: 16, bindable: true },
  },
};
