export const initSearch = (onSearch) => {
    $('#search-input').on('keyup', function() {
        const value = $(this).val().toLowerCase();
        onSearch(value); 
    });
};