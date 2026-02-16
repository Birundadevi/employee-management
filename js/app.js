import { fetchEmployees } from './api/EmployeeAPI.js';
import { downloadCSV } from './utils/helpers.js';
import { DataService } from './services/DataService.js';
import { renderTable } from './components/TableComponent.js';
import { initSearch } from './components/SearchComponent.js';
import { renderPagination } from './components/PaginationComponent.js';

const ds = new DataService();
let currentPage = 1;
const rowsPerPage = 5;

$(document).ready(async function () {

    initSearch((term) => {
        const filtered = ds.filter(term, ds.getUniqueDepartments());
        renderTable(filtered, handleDelete);
    });
    try {

        const rawData = await fetchEmployees();

        const formatted = rawData.map(u => ({
            id: u.id,
            name: u.name,
            email: u.email,
            role: "Developer",
            department: u.id % 2 === 0 ? "Engineering" : "Sales"
        }));

        ds.setEmployees(formatted);
        renderTable(ds.getEmployees(), handleDelete);
    } catch (error) {
        console.error("Initialization failed:", error);
        $('#employee-table tbody').html('<tr><td colspan="5">Failed to load data.</td></tr>');
    }

    function handleDelete(id, name) {
        if (confirm(`Delete ${name}?`)) {
            ds.delete(id);
            renderTable(ds.getEmployees(), handleDelete);
        }
    }

    function renderFilters() {
        const depts = ds.getUniqueDepartments();
        $('#department-filters').empty();
        depts.forEach(dept => {
            $('#department-filters').append(`
                <label><input type="checkbox" class="dept-check" value="${dept}" checked> ${dept}</label>
            `);
        });
    }

    function refreshUI(searchTerm = '') {
        const selectedDepts = $('.dept-check:checked').map(function () { return $(this).val(); }).get();
        const filteredData = ds.filter(searchTerm, selectedDepts);
        const start = (currentPage - 1) * rowsPerPage;
        const paginatedData = filteredData.slice(start, start + rowsPerPage);

        renderTable(paginatedData, (id, name) => {
            if (confirm(`Delete ${name}?`)) {
                ds.delete(id);
                refreshUI($('#search-input').val());
            }
        });

        renderPagination(filteredData.length, rowsPerPage, currentPage,(newPage) => {
            currentPage = newPage;
            refreshUI($('#search-input').val());
        });
    }

    
    $('#export-csv').on('click', () => downloadCSV(ds.getEmployees()));


    $('#add-btn').on('click', () => $('#employee-modal').fadeIn());


    $('#close-modal').on('click', () => $('#employee-modal').fadeOut());


    $('#save-employee').on('click', function () {
        const name = $('#new-name').val().trim();
        const email = $('#new-email').val().trim();
        const role = $('#new-role').val().trim();
        const department = $('#new-dept').val();

        if (!name || !email || !role) {
            alert("Please fill in all fields!");
            return;
        }

        const newEmployee = {
            id: Date.now(),
            name: name,
            email: email,
            role: role,
            department: department
        };


        ds.add(newEmployee);


        renderFilters();
        refreshUI();

        $('#new-name, #new-email, #new-role').val('');
        $('#employee-modal').fadeOut();
    });

    $('#search-input').on('keyup', refreshUI);
    $('#department-filters').on('change', '.dept-check', refreshUI);

    $('#employee-table').on('click', '.delete-btn', function () {
        const id = $(this).closest('tr').data('id');
        if (confirm("Delete this record?")) {
            ds.delete(id);
            refreshUI();
        }
    });
});