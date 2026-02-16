export function downloadCSV(data) {
    if (data.length === 0) return alert("No data to export!");

     const headers = ["ID", "Name", "Email", "Role", "Department"];

    const csvRows = data.map(emp => [
        emp.id,
        `"${emp.name}"`, 
        emp.email,
        emp.role,
        emp.department
    ].join(","));

    const csvContent = [headers.join(","), ...csvRows].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    
    link.setAttribute("href", url);
    link.setAttribute("download", "employee_report.csv");
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}