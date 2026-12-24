# Raichur Pathways

This offline prototype finds source-linked training, job-search support and small-business guidance. Its district dashboard uses fictional demand to demonstrate how an official could review gaps in the catalogue.

## Run the prototype

Open `Raichur_Pathways.html` in an updated browser. Unzip the download first. The demo does not require installation, an account, a server, or an API key. Official source links need internet access. Read-aloud requires an offline voice for the selected language.

1. Choose **Try the Manvi example** to see the Electrician pathway at Government ITI Manvi. Open **Next steps** to see the directory and centre contacts.
2. Start over and select **Maski**, set the language to Kannada if desired, and enter **ಕಂಪ್ಯೂಟರ್ ಮತ್ತು ಟೈಪಿಂಗ್**. Choose training and local options. The app shows an empty state. Use **Show options in other areas** to surface Raichur’s computer training listing.
3. Choose **District view** and filter to **Maski**. The district dashboard shows 30 fictional youth across three visible groups, including 19 with no named local match. The numbers illustrate the workflow and have no empirical meaning.
4. For self-employment, search for “start a tailoring business” and choose the small-business support pathway. The result describes preparation steps and links to official guidance.

The prototype does not send typed data to a service or persist it across reloads. The browser opens external links only when you choose one.

## Rebuild and test

With Node.js 20 or newer, run these commands from the extracted directory.

```sh
node build.cjs Raichur_Pathways.html
node --test matcher.test.cjs
```

The build embeds the engine, public catalogue, translated UI and fictional cohorts into a single HTML file. The Python or browser runtime is not needed for building or testing the matcher. There are no npm dependencies.

- `catalog.cjs` is the authoritative list of records, area labels, interest vocabularies, sources and fictional groups.
- `matcher.cjs` implements TF-IDF retrieval, cosine similarity, intent filtering, local preference, abstention and aggregate calculations.
- `template.html` and `ui.js` contain the layout and interactions.
- `opportunities.csv` exposes the 29 catalogue entries and primary evidence URLs.
- `synthetic_cohorts.csv` exposes the 21 fictional inputs so the demo is reproducible.
- `Data_Register.md` describes provenance, gaps and future validation.
- `Stage_1_Checklist.md` records official rules and remaining submission decisions.

The 16 checked scenarios include English, Kannada and mixed-language matching, no-match handling, a training qualification flag, source coverage and low-count suppression. These are functional checks. Measure matching quality independently before making claims about generalisation or deployment.

The wizard, locality choices and actionable recommendations adapt your Gramin Advisor design. The bilingual, plain-language help and optional read-aloud adapt the accessibility patterns documented for Studyroom. The prototype uses new implementation code.
