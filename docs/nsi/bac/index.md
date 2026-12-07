---
author: Anaël BARODINE
title: Annales de bac
hide:
  - toc
---

# Annales de bac

Ici, votre cher prof rassemble des **annales de baccalauréat de NSI** en version **remise en forme** (correction des coquilles et mise en gras), ainsi que, pour la plupart, une **proposition de correction**.

Ces **propositions de corrections** ne sont que des **propositions** à la seule appréciation du prof.

Ces annales sont proposées **en isolant les exercices** afin de pouvoir s'entraîner sur **un seul thème** précis.

<div style="text-align: center;">
    <select id="theme_select" class="input-submit" onchange="filter_controles(controles);">
        <option value="all">Tous les thèmes</option>
        <option value="1">Th.1 - Programmation</option>
        <option value="2">Th.2 - Représentation des données</option>
        <option value="3">Th.3 - Conception et analyse d'algorithmes</option>
        <option value="4">Th.4 - Données en tables et bases de données</option>
        <option value="5">Th.5 - Architecture des ordinateurs</option>
        <option value="6">Th.6 - Réseaux</option>
        <option value="7">Th.7 - Web</option>
        <option value="8">Th.8 - Structures de données</option>
        <option value="9">Th.9 - Sécurité des communications</option>
    </select>
</div>

| Code | Thème<sup>*</sup> | Contenu | Sujet |
|:--|:--|:--|:--|
|<div id="table_details_icon" class="icon-loading icon-color-gray"></div>| | | |


<sup>*</sup> Thème dominant, certains exercices peuvent traiter plusieurs thèmes.

<script src="https://unpkg.com/tablesort@5.3.0/dist/tablesort.min.js"></script>
<script>
    window.addEventListener("load", function() { make_table_challenges(); fetch_bac(); });
</script>
<style>
    table thead tr th:nth-child(1) {
        min-width: 4rem !important;
    }
    table thead tr th:nth-child(2) {
        min-width: 10rem !important;
    }
    table thead tr th:nth-child(3) {
        min-width: 10rem !important;
    }
    table thead tr th:nth-child(4) {
        min-width: 9rem !important;
    }
    table td:not(:first-child) {
        border-left: .05rem solid var(--md-typeset-table-color);
    }
    table td, table th {
        vertical-align: middle !important;
    }
    table td:first-child {
        white-space: nowrap;
    }
    table tbody tr td:nth-child(1), table tbody tr td:nth-child(2) {
        text-align: center !important;
    }
    table td ul {
        margin: 0 !important;
        font-size: smaller;
    }
    table td li {
        margin: 0 !important;
    }
    table td:last-child ul {
        list-style-type: none;
    }
    table td:last-child {
        padding-left: 4px !important;
        padding-right: 4px !important;
    }
    table td p {
        text-align: center;
        margin-bottom: 0.25rem;
        font-style: italic;
    }
    .th1 {
        background-color: #6aa84f1a;
    }
    .th2 {
        background-color: #1155cc1a;
    }
    .th3 {
        background-color: #bf90001a;
    }
    .th4 {
        background-color: #a64d791a;
    }
    .th5 {
        background-color: #a61c001a;
    }
    .th6 {
        background-color: #c27ba01a;
    }
    .th7 {
        background-color: #674ea71a;
    }
    .th8 {
        background-color: #308f961a;
    }
    .th9 {
        background-color: #38761d1a;
    }
</style>