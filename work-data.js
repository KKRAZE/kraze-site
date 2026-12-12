/* KRAZE work store. Loaded by work.html and admin.html.
   Items live in this browser only (localStorage).
   groups: best = highest selling, popular = most popular, other = the rest. */

(function () {
    var KEY = "kraze-work-v1";
    var MAX_CHARS = 3600000;

    var SAMPLES = [
        { id: "sample-1", title: "Poster series 01", kind: "Poster", group: "best", year: "2026", src: "", sample: true },
        { id: "sample-2", title: "Event flyer", kind: "Flyer", group: "popular", year: "2026", src: "", sample: true },
        { id: "sample-3", title: "Business card set", kind: "Business card", group: "other", year: "2026", src: "", sample: true }
    ];

    function read() {
        try {
            var raw = localStorage.getItem(KEY);
            if (!raw) return [];
            var list = JSON.parse(raw);
            if (!Array.isArray(list)) return [];
            return list.filter(function (item) { return item && item.id && item.src; });
        } catch (err) {
            return [];
        }
    }

    function save(list) {
        var total = list.reduce(function (sum, item) { return sum + String(item.src).length; }, 0);
        if (total > MAX_CHARS) {
            throw new Error("Storage is full. Delete an old piece, then add this photo again.");
        }
        localStorage.setItem(KEY, JSON.stringify(list));
    }

    function add(item) {
        var list = read();
        list.unshift(item);
        save(list);
        return list;
    }

    function remove(id) {
        var list = read().filter(function (item) { return item.id !== id; });
        save(list);
        return list;
    }

    function all() {
        var list = read();
        return list.length ? list : SAMPLES.slice();
    }

    function label(group) {
        if (group === "best") return "Best selling";
        if (group === "popular") return "Most popular";
        return "Other work";
    }

    window.KrazeWork = {
        KEY: KEY,
        MAX_CHARS: MAX_CHARS,
        samples: SAMPLES,
        read: read,
        add: add,
        remove: remove,
        all: all,
        label: label
    };
})();
