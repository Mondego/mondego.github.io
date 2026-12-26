$(document).ready(function () {

    const PAGE_SIZE = 10;          // publications per page

    // Year buttons: the past 5 years (current year and the 4 before it), then "Older".
    const NUM_RECENT_YEARS = 5;
    const present = new Date().getFullYear();
    const recent_years = [];
    for (let i = 0; i < NUM_RECENT_YEARS; i++) {
        recent_years.push(present - i);
    }
    // a paper accepted for next year gets its own button too
    if ($('.papers.' + (present + 1)).length > 0) recent_years.unshift(present + 1);

    // add year filter buttons dynamically
    $('#filterByYear').append('<button type="button" class="btn  filterBtn selected" id="all">All</button>');
    recent_years.forEach(function (year) {
        // skip years with no publications (e.g. 2022)
        if ($('.papers.' + year).length === 0) return;
        $('#filterByYear').append('<button type="button" class="btn  filterBtn " id="' + year + '">' + year + '</button>');
    });
    $('#filterByYear').append('<button type="button" class="btn filterBtn " id="older">Older</button>');

    // the publications matching a filter button
    function matching(filter_id) {
        if (filter_id == 'all') return $('.papers');
        if (filter_id == 'older') {
            let older = $('.papers');
            recent_years.forEach(function (year) { older = older.not('.' + year); });
            return older;
        }
        return $('.papers.' + filter_id);
    }

    let current = $('.papers');

    // page numbers to show: always first and last, plus two either side of the current page
    function pageList(page, total) {
        const pages = [];
        for (let p = 1; p <= total; p++) {
            if (p == 1 || p == total || Math.abs(p - page) <= 2) {
                pages.push(p);
            } else if (pages[pages.length - 1] !== '…') {
                pages.push('…');
            }
        }
        return pages;
    }

    function showPage(page) {
        const total = Math.max(1, Math.ceil(current.length / PAGE_SIZE));
        page = Math.min(Math.max(1, page), total);

        $('.papers').hide();
        current.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).show();

        const pager = $('#pub-pager').empty();
        if (total <= 1) return;
        pager.append('<button type="button" class="pageBtn" data-page="' + (page - 1) + '"' +
            (page == 1 ? ' disabled' : '') + ' aria-label="Previous page">&lsaquo; Prev</button>');
        pageList(page, total).forEach(function (p) {
            if (p === '…') {
                pager.append('<span class="pageGap">…</span>');
            } else {
                pager.append('<button type="button" class="pageBtn' + (p == page ? ' current' : '') +
                    '" data-page="' + p + '"' + (p == page ? ' aria-current="page"' : '') + '>' + p + '</button>');
            }
        });
        pager.append('<button type="button" class="pageBtn" data-page="' + (page + 1) + '"' +
            (page == total ? ' disabled' : '') + ' aria-label="Next page">Next &rsaquo;</button>');
        pager.append('<span class="pageInfo">' + current.length + ' publications</span>');
    }

    // click on a filter button: filter, then go back to page 1
    $('.filterBtn').click(function (event) {
        let filter_id = event.target.id;
        $('.filterBtn.selected').removeClass('selected');
        $('#' + filter_id).addClass('selected');
        current = matching(filter_id);
        showPage(1);
    });

    // click on a page button: show that page and scroll back to the top of the list
    $('#pub-pager').on('click', '.pageBtn', function () {
        if ($(this).prop('disabled')) return;
        showPage(parseInt($(this).data('page'), 10));
        const top = $('#publications_space').offset().top - 80;   // room for the fixed navbar
        if ($(window).scrollTop() > top) $('html, body').scrollTop(top);
    });

    showPage(1);
})
