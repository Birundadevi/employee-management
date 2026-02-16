export const renderPagination = (totalItems, itemsPerPage, currentPage, onPageChange) => {
    const $container = $('#pagination-container');
    $container.empty();

    const totalPages = Math.ceil(totalItems / itemsPerPage);
    if (totalPages <= 1) return;

    for (let i = 1; i <= totalPages; i++) {
        const activeClass = (i === currentPage) ? 'active' : '';
        const $btn = $(`<button class="page-btn ${activeClass}">${i}</button>`);
        
        $btn.on('click', function() {
            onPageChange(i);
        });

        $container.append($btn);
    }
};