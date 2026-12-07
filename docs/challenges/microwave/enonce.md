---
author: Anaël BARODINE
title: ⁑ Microwave
---

# ⁑ Microwave

!!! abstract "Contexte"
    Challenge proposé par le prof, [inspiré du puzzle du jour 5 de l'Advent of Code 2026](https://adventofcode.com/2026/day/5) – Décembre 2026

**Toto le chat** vient de recevoir un drôle de micro-onde. Ce dernier possède
un fonctionnement similaire à tous les autres micro-ondes : il chauffe
**pendant une durée** la nourriture, cette durée étant **choisie** en
**appuyant sur des boutons**.

Cependant, ce micro-onde est un peu spécial… En effet
**les boutons semblent assez différents**. En lisant le mode d'emploi, voici la
fonction de chaque bouton :

- `[7]` : Ajoute le chiffre `7` au nombre affiché. Par exemple, si la valeur
  affichée est `4`, alors elle est remplacée par `47`. Dans le cas où la valeur
  est `0`, elle est remplacée par le chiffre `7`.
- `[x3]` : Multiplie la valeur par 3. Par exemple, si la valeur affichée est
  `6`, alors elle est remplacée par `18`.
- `[/2]` : Divise la valeur par 2, arrondi à l'entier inférieur. Par exemple,
  si la valeur affichée est `9`, alors elle est remplacée par `4`.
- `[7→3]` : Remplace tous les chiffres `7` dans le nombre affiché par le
  chiffre `3`. Par exemple, si la valeur affichée est `707`, alors elle est
  remplacée par `303`.
- `[rev]` : Inverse l'ordre des chiffres de la valeur affichée. Par exemple, si
  la valeur affichée est `546`, alors elle est remplacée par `645`. Si le
  résultat de cette inversion commence par un zéro, alors il est ignoré. Par
  exemple, si la valeur affichée est `100`, alors elle est remplacée par `1`.
- `[sort]` : Réorganise chaque chiffre de la valeur affichée par ordre
  croissant. Par exemple, si la valeur affichée est `271`, alors elle est
  remplacée par `127`. Si le résultat de cette inversion commence par un zéro,
  alors il est ignoré. Par exemple, si la valeur affichée est `501`, alors elle
  est remplacée par `15`.
- `[oct]` : Remplace la valeur affichée par sa représentation en octal. Par
  exemple, si la valeur affichée est `123`, alors elle est remplacée par `173`.
- `[←]` : Efface le chiffre de droite de la valeur représentée. Par exemple,
  si la valeur affichée est `427`, elle est remplacée par `42`. Si la valeur
  affichée ne se compose que d'un seul chiffre, alors elle est remplacée par
  `0`.

Enfin, l'écran analogique du micro-onde ne permet d'afficher que **4 chiffres**.
Toute pression sur l'un des boutons qui résulterait en un nombre **ne pouvant pas
être affiché** n'est simplement **pas pris en compte**. Par exemple, appuyer sur le
bouton `[*3]` lorsque l'écran affiche `3748` n'aura aucun effet.

!!! example "Tester le micro-onde"
    <div class="challenge-input">
        <label for="microwave_display">Affichage</label>
        <div class="info-input-div">
            <input type="text" id="microwave_display" class="info-input-input" spellcheck="false" value="0" disabled>
        </div>
        <div style="display: flex; flex-direction: column">
            <div style="display: flex; flex-direction: row">
                <input style="width: 100%; margin-left: 4px; margin-right: 4px; font-family: monospace;" id="submit" class="input-submit" type="button" value="[7]" onclick="append_7();">
                <input style="width: 100%; margin-left: 4px; margin-right: 4px; font-family: monospace;" id="submit" class="input-submit" type="button" value="[x3]" onclick="times_3();">
                <input style="width: 100%; margin-left: 4px; margin-right: 4px; font-family: monospace;" id="submit" class="input-submit" type="button" value="[/2]" onclick="half();">
            </div>
            <div style="display: flex; flex-direction: row">
                <input style="width: 100%; margin-left: 4px; margin-right: 4px; font-family: monospace;" id="submit" class="input-submit" type="button" value="[7→3]" onclick="substitute();">
                <input style="width: 100%; margin-left: 4px; margin-right: 4px; font-family: monospace;" id="submit" class="input-submit" type="button" value="[rev]" onclick="reverse();">
                <input style="width: 100%; margin-left: 4px; margin-right: 4px; font-family: monospace;" id="submit" class="input-submit" type="button" value="[sort]" onclick="sort();">
            </div>
            <div style="display: flex; flex-direction: row">
                <input style="width: 100%; margin-left: 4px; margin-right: 4px; font-family: monospace;" id="submit" class="input-submit" type="button" value="[oct]" onclick="octal();">
                <input style="width: 100%; margin-left: 4px; margin-right: 4px; font-family: monospace;" id="submit" class="input-submit" type="button" value="[←]" onclick="backspace();">
            </div>
        </div>
    </div>
    <script src="../microwave.js"></script>

---

### Étape 1 - Valeurs accessibles par trois pressions

Ce n'est pas très pratique à première vue… Mais après une phase d'adaptation,
cela ne devrait pas poser trop de problème. Toto aimerait savoir
**quelles durées sont accessibles** en appuyant tout au plus sur 3 boutons
seulement (sachant que la valeur avant toute pression est `0`).

Par exemple, après **une pression**, il y a **2 valeurs accessibles** :

```
0: Aucune pression, [7→3], [x3], [/2], [oct], [rev], [sort] ou [←]
7: [7]
```

Après **deux pressions**, il y a **5 valeurs accessibles**
(ci-dessous, certaines valeurs sont accessibles par plusieurs combinaisons,
il n'est écrit qu'une seule de ces combinaisons par lisibilité) :

```
0: Aucune pression
3: [7][7→3]
7: [7]
21: [7][x3]
77: [7][7]
```

La **somme de toutes les valeurs accessibles** par au plus **deux pressions**
vaut ainsi **108** (0 + 3 + 7 + 21 + 77).

!!! question "Question"
    **Quelle est la somme de toutes les valeurs accessibles par au plus 3 pressions sur les boutons**

    Format de réponse : `4179`.
    
    === "Anonyme"
        <div class="challenge-input">
            <label for="flag_anon">Réponse</label>
            <div class="info-input-div">
                <div id="icon_anon" class="info-input-icon icon-waiting icon-color-white"></div>
                <input type="text" id="flag_anon" class="info-input-input" spellcheck="false" placeholder="réponse">
            </div>
            <input id="submit_anon" class="input-submit" type="button" value="Vérifier" onclick="check_flag_anon('microwave_1');">
        </div>
    === "Via profil"
        <div class="challenge-input">
            <label for="username">Identifiants</label>
            <div class="info-input-div">
                <div id="icon_credentials" class="info-input-icon icon-waiting icon-color-white"></div>
                <input type="text" id="username" class="info-input-input" spellcheck="false" placeholder="identifiant">
                <span class="info-input-credential-separator">:</span>
                <input type="password" id="password" class="info-input-input" spellcheck="false" placeholder="mot de passe">
            </div>
            <label for="flag">Réponse</label>
            <div class="info-input-div">
                <div id="icon_flag" class="info-input-icon icon-waiting icon-color-white"></div>
                <input type="text" id="flag" class="info-input-input" spellcheck="false" placeholder="réponse">
            </div>
            <input id="submit" class="input-submit" type="button" value="Vérifier" onclick="check_flag('microwave_1');">
        </div>

---

### Étape 2 - Valeurs accessibles tout court

Finalement, Toto prend rapidement le pli. Il aimerait savoir si certaines
valeurs sont **impossibles à atteintre** en appuyant un nombre arbitraire de
fois sur les boutons.

!!! question "Question"
    **Quelle est la somme de toutes les valeurs affichables qui sont impossibles à atteindre ?**

    Format de réponse : `500457`.
    
    === "Anonyme"
        <div class="challenge-input">
            <label for="flag_anon">Réponse</label>
            <div class="info-input-div">
                <div id="icon_anon" class="info-input-icon icon-waiting icon-color-white"></div>
                <input type="text" id="flag_anon" class="info-input-input" spellcheck="false" placeholder="réponse">
            </div>
            <input id="submit_anon" class="input-submit" type="button" value="Vérifier" onclick="check_flag_anon('microwave_2');">
        </div>
    === "Via profil"
        <div class="challenge-input">
            <label for="username">Identifiants</label>
            <div class="info-input-div">
                <div id="icon_credentials" class="info-input-icon icon-waiting icon-color-white"></div>
                <input type="text" id="username" class="info-input-input" spellcheck="false" placeholder="identifiant">
                <span class="info-input-credential-separator">:</span>
                <input type="password" id="password" class="info-input-input" spellcheck="false" placeholder="mot de passe">
            </div>
            <label for="flag">Réponse</label>
            <div class="info-input-div">
                <div id="icon_flag" class="info-input-icon icon-waiting icon-color-white"></div>
                <input type="text" id="flag" class="info-input-input" spellcheck="false" placeholder="réponse">
            </div>
            <input id="submit" class="input-submit" type="button" value="Vérifier" onclick="check_flag('microwave_2');">
        </div>