(function () {
    "use strict";
    var results = [
        { rank: 1, name: "Franjo von Allmen", noc: "SUI", time: "1:51.61", gap: 0.00 },
        { rank: 2, name: "Giovanni Franzoni", noc: "ITA", time: "1:51.81", gap: 0.20 },
        { rank: 3, name: "Dominik Paris", noc: "ITA", time: "1:52.11", gap: 0.50 },
        { rank: 4, name: "Marco Odermatt", noc: "SUI", time: "1:52.31", gap: 0.70 },
        { rank: 5, name: "Alexis Monney", noc: "SUI", time: "1:52.36", gap: 0.75 },
        { rank: 6, name: "Vincent Kriechmayr", noc: "AUT", time: "1:52.38", gap: 0.77 },
        { rank: 7, name: "Daniel Hemetsberger", noc: "AUT", time: "1:52.58", gap: 0.97 },
        { rank: 8, name: "Nils Allegre", noc: "FRA", time: "1:52.80", gap: 1.19 },
        { rank: 9, name: "James Crawford", noc: "CAN", time: "1:53.00", gap: 1.39 },
        { rank: 10, name: "Kyle Negomir", noc: "USA", time: "1:53.20", gap: 1.59 },
        { rank: 11, name: "Mattia Casse", noc: "ITA", time: "1:53.28", gap: 1.67 },
        { rank: 12, name: "Miha Hrobat", noc: "SLO", time: "1:53.30", gap: 1.69 },
        { rank: 13, name: "Bryce Bennett", noc: "USA", time: "1:53.45", gap: 1.84 },
        { rank: 14, name: "Cameron Alexander", noc: "CAN", time: "1:53.49", gap: 1.88 },
        { rank: 15, name: "Raphael Haaser", noc: "AUT", time: "1:53.50", gap: 1.89 },
        { rank: 16, name: "Martin Cater", noc: "SLO", time: "1:53.51", gap: 1.90 },
        { rank: 17, name: "Florian Schieder", noc: "ITA", time: "1:53.57", gap: 1.96 },
        { rank: 18, name: "Ryan Cochran-Siegle", noc: "USA", time: "1:53.63", gap: 2.02 },
        { rank: 19, name: "Sam Morse", noc: "USA", time: "1:53.68", gap: 2.07 },
        { rank: 20, name: "Elian Lehto", noc: "FIN", time: "1:53.83", gap: 2.22 },
        { rank: 21, name: "Simon Jocher", noc: "GER", time: "1:54.01", gap: 2.40 },
        { rank: 22, name: "Nils Alphand", noc: "FRA", time: "1:54.06", gap: 2.45 },
        { rank: 23, name: "Stefan Rogentin", noc: "SUI", time: "1:54.18", gap: 2.57 },
        { rank: 24, name: "Jan Zabystran", noc: "CZE", time: "1:54.39", gap: 2.78 },
        { rank: 25, name: "Jeffrey Read", noc: "CAN", time: "1:54.56", gap: 2.95 },
        { rank: 26, name: "Stefan Babinsky", noc: "AUT", time: "1:54.73", gap: 3.12 },
        { rank: 27, name: "Alban Elezi Cannaferina", noc: "FRA", time: "1:54.90", gap: 3.29 },
        { rank: 28, name: "Brodie Seger", noc: "CAN", time: "1:54.96", gap: 3.35 },
        { rank: 29, name: "Marco Pfiffner", noc: "LIE", time: "1:55.66", gap: 4.05 },
        { rank: 30, name: "Barnabas Szollos", noc: "ISR", time: "1:57.03", gap: 5.42 },
        { rank: 31, name: "Arnaud Alessandria", noc: "MON", time: "1:57.15", gap: 5.54 },
        { rank: 32, name: "Elvis Opmanis", noc: "LAT", time: "1:59.24", gap: 7.63 },
        { rank: 33, name: "Dmytro Shepiuk", noc: "UKR", time: "2:00.11", gap: 8.50 },
        { rank: 34, name: "Cormac Comerford", noc: "IRL", time: "2:04.40", gap: 12.79 },
        { rank: null, name: "Maxence Muzaton", noc: "FRA", time: "DNF", gap: null },
        { rank: null, name: "Adrian Smiseth Sejersted", noc: "NOR", time: "DNF", gap: null }
    ];
    var countryNames = { SUI: "Switzerland", ITA: "Italy", AUT: "Austria", FRA: "France", CAN: "Canada", USA: "United States", SLO: "Slovenia", FIN: "Finland", GER: "Germany", CZE: "Czechia", LIE: "Liechtenstein", ISR: "Israel", MON: "Monaco", LAT: "Latvia", UKR: "Ukraine", IRL: "Ireland", NOR: "Norway" };
    var country = document.getElementById("downhill-country");
    var search = document.getElementById("downhill-search");
    var sortButton = document.getElementById("downhill-sort");
    var chart = document.getElementById("downhill-chart");
    var tableBody = document.getElementById("downhill-table-body");
    var count = document.getElementById("downhill-count");
    var reverse = false;

    Object.keys(countryNames).sort(function (a, b) { return countryNames[a].localeCompare(countryNames[b]); }).forEach(function (code) {
        var option = document.createElement("option");
        option.value = code;
        option.textContent = countryNames[code];
        country.appendChild(option);
    });

    function render() {
        var query = search.value.trim().toLowerCase();
        var visible = results.filter(function (r) {
            var matchesCountry = country.value === "all" || r.noc === country.value;
            var matchesText = !query || (r.name + " " + r.noc + " " + (r.rank || "DNF")).toLowerCase().indexOf(query) !== -1;
            return matchesCountry && matchesText;
        });
        visible.sort(function (a, b) {
            if (a.rank === null) return 1;
            if (b.rank === null) return -1;
            return reverse ? b.rank - a.rank : a.rank - b.rank;
        });
        chart.replaceChildren();
        tableBody.replaceChildren();
        visible.forEach(function (r) {
            var row = document.createElement("div");
            row.className = "downhill-row" + (r.rank && r.rank <= 3 ? " medal-row medal-" + r.rank : "");
            row.setAttribute("role", "listitem");
            var label = document.createElement("span");
            label.className = "downhill-label";
            label.textContent = (r.rank ? "#" + r.rank : "DNF") + " · " + r.name + " (" + r.noc + ")";
            var track = document.createElement("span");
            track.className = "downhill-track";
            var bar = document.createElement("span");
            bar.className = "downhill-bar";
            if (r.gap === null) {
                track.textContent = "Did not finish";
                track.classList.add("did-not-finish");
            } else {
                bar.style.width = Math.max(4, 100 - r.gap / 12.79 * 96) + "%";
                track.appendChild(bar);
            }
            var value = document.createElement("span");
            value.className = "downhill-value";
            value.textContent = r.time + (r.gap === null || r.gap === 0 ? "" : " · +" + r.gap.toFixed(2) + "s");
            row.append(label, track, value);
            chart.appendChild(row);

            var tr = document.createElement("tr");
            [r.rank ? String(r.rank) : "DNF", r.name, countryNames[r.noc] + " (" + r.noc + ")", r.time, r.gap === null ? "—" : r.gap === 0 ? "—" : "+" + r.gap.toFixed(2) + "s"].forEach(function (text) {
                var td = document.createElement("td");
                td.textContent = text;
                tr.appendChild(td);
            });
            tableBody.appendChild(tr);
        });
        count.textContent = "Showing " + visible.length + " of 36 starters, including two did-not-finish results.";
    }

    country.addEventListener("change", render);
    search.addEventListener("input", render);
    sortButton.addEventListener("click", function () {
        reverse = !reverse;
        sortButton.textContent = reverse ? "Sort: last to first" : "Sort: fastest first";
        sortButton.setAttribute("aria-pressed", String(reverse));
        render();
    });
    render();
}());
