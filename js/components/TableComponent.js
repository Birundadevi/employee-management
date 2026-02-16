export const renderTable = (data, onDelete) => {
    const $tbody = $('#employee-table tbody').empty();

    data.forEach(emp => {
        const $row = $(`
            <tr data-id="${emp.id}">
                <td>${emp.name}</td>
                <td>${emp.email}</td>
                <td>${emp.role}</td>
                <td>${emp.department}</td>
                <td><button class="delete-btn">Delete</button></td>
            </tr>
        `);

        $row.find('.delete-btn').on('click', () => onDelete(emp.id, emp.name));
        
        $tbody.append($row);
    });
};