(function (window) {
    'use strict';

    var SHAPES = {
        home: '<polygon points="3,11 12,3 21,11"/><polyline points="5,10 5,20 19,20 19,10"/><rect x="10" y="14" width="4" height="6"/>',
        doc: '<rect x="5" y="3" width="14" height="18" rx="2"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/>',
        chart: '<line x1="4" y1="20" x2="20" y2="20"/><rect x="6" y="11" width="3" height="9"/><rect x="11" y="6" width="3" height="14"/><rect x="16" y="9" width="3" height="11"/>',
        cube: '<polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"/><polyline points="4,7.5 12,12 20,7.5"/><line x1="12" y1="12" x2="12" y2="21"/>',
        transfer: '<polyline points="4,8 20,8"/><polyline points="16,4 20,8 16,12"/><polyline points="20,16 4,16"/><polyline points="8,12 4,16 8,20"/>',
        cart: '<polyline points="3,5 6,5 8,15 19,15 21,8 7,8"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="17.5" cy="19" r="1.5"/>',
        arrowDown: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="16"/><polyline points="8.5,12.5 12,16 15.5,12.5"/>',
        arrowUp: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="8"/><polyline points="8.5,11.5 12,8 15.5,11.5"/>',
        clock: '<circle cx="12" cy="12" r="9"/><polyline points="12,7 12,12 16,14"/>',
        alert: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="13"/><circle cx="12" cy="16.5" r="0.6" fill="currentColor"/>',
        ledger: '<rect x="4" y="3" width="16" height="18" rx="2"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="11" y2="11"/><line x1="13" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="11" y2="15"/><line x1="13" y1="15" x2="16" y2="15"/>',
        users: '<circle cx="9" cy="8" r="3.5"/><path d="M3,19 a6,6 0 0 1 12,0"/><circle cx="16.5" cy="9" r="2.5"/><path d="M16,14 a5,5 0 0 1 5,5"/>',
        store: '<rect x="4" y="10" width="16" height="10"/><polygon points="3,10 5,4 19,4 21,10"/><rect x="10" y="14" width="4" height="6"/>',
        megaphone: '<polygon points="4,10 15,5 15,19 4,14"/><rect x="15" y="9" width="4" height="6" rx="1"/><line x1="7" y1="15" x2="8.5" y2="20"/>',
        shield: '<polygon points="12,3 20,6.5 18.5,15.5 12,21 5.5,15.5 4,6.5"/><polyline points="9,12 11.2,14.2 15.5,9.5"/>',
        cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><circle cx="7" cy="12" r="0.6" fill="currentColor"/><circle cx="17" cy="12" r="0.6" fill="currentColor"/>',
        card: '<rect x="3" y="6" width="18" height="12" rx="2"/><line x1="3" y1="10.5" x2="21" y2="10.5"/><line x1="7" y1="14.5" x2="11" y2="14.5"/>',
        bell: '<path d="M6,16 v-5 a6,6 0 0 1 12,0 v5 l2,2 h-16 z"/><line x1="10" y1="20" x2="14" y2="20"/>',
        calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/>',
        logout: '<polyline points="9,4 4,4 4,20 9,20"/><line x1="9" y1="12" x2="20" y2="12"/><polyline points="16,8 20,12 16,16"/>',
        plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
        search: '<circle cx="10.5" cy="10.5" r="6.5"/><line x1="15.5" y1="15.5" x2="20.5" y2="20.5"/>',
        close: '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>',
        check: '<circle cx="12" cy="12" r="9"/><polyline points="8.5,12.5 11,15 16,9.5"/>',
        print: '<polyline points="6,9 6,4 18,4 18,9"/><rect x="4" y="9" width="16" height="8" rx="1"/><rect x="7" y="14" width="10" height="6"/>',
        download: '<line x1="12" y1="4" x2="12" y2="15"/><polyline points="7.5,10.5 12,15 16.5,10.5"/><polyline points="4,17 4,20 20,20 20,17"/>',
        edit: '<rect x="4" y="4" width="16" height="16" rx="2"/><line x1="9" y1="15" x2="15.5" y2="8.5"/><polyline points="13,8.5 15.5,8.5 15.5,11"/>',
        warn: '<polygon points="12,3.5 21.5,20 2.5,20"/><line x1="12" y1="10" x2="12" y2="14.5"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor"/>',
        sparkle: '<polygon points="12,3 14.2,9.8 21,12 14.2,14.2 12,21 9.8,14.2 3,12 9.8,9.8"/>',
        menu: '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>',
        chevLeft: '<polyline points="15,5 8,12 15,19"/>',
        chevRight: '<polyline points="9,5 16,12 9,19"/>',
        calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><rect x="8" y="6" width="8" height="3.5"/><circle cx="8.5" cy="13" r="0.7" fill="currentColor"/><circle cx="12" cy="13" r="0.7" fill="currentColor"/><circle cx="15.5" cy="13" r="0.7" fill="currentColor"/><circle cx="8.5" cy="16.5" r="0.7" fill="currentColor"/><circle cx="12" cy="16.5" r="0.7" fill="currentColor"/><circle cx="15.5" cy="16.5" r="0.7" fill="currentColor"/>',
        tag: '<polygon points="4,4 12,4 20,12 12,20 4,12"/><circle cx="8.5" cy="8.5" r="1.2"/>',
        clip: '<path d="M16,6 l-8,8 a3,3 0 0 0 4.2,4.2 l8,-8 a5,5 0 0 0 -7,-7 l-8.5,8.5"/>',
        chat: '<rect x="3" y="4" width="18" height="13" rx="2"/><polyline points="7,17 7,21 12,17"/><line x1="7.5" y1="9.5" x2="16.5" y2="9.5"/><line x1="7.5" y1="13" x2="13.5" y2="13"/>',
        upload: '<line x1="12" y1="15" x2="12" y2="4"/><polyline points="7.5,8.5 12,4 16.5,8.5"/><polyline points="4,17 4,20 20,20 20,17"/>',
        refresh: '<path d="M20,12 a8,8 0 1 1 -2.3,-5.6"/><polyline points="20,4 20,9 15,9"/>',
        arrowRight: '<line x1="4" y1="12" x2="20" y2="12"/><polyline points="14,6 20,12 14,18"/>'
    };

    window.AlbarkatIcons = {
        svg: function (name, className) {
            var body = SHAPES[name] || SHAPES.sparkle;
            var cls = className || 'icon';
            return (
                '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
                'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                body +
                '</svg>'
            );
        }
    };
})(window);
