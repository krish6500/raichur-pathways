# Raichur Pathways data register

Sources checked on 24 December 2026. Directory records are a dated snapshot. Public access does not establish blanket redistribution rights. The prototype uses short factual records and verification links. Review reuse terms before bulk redistribution or integration.

| Source | Prototype treatment | Limits |
|---|---|---|
| [Raichur District Government ITIs](https://raichur.nic.in/en/government-industrial-training-institute-iti/) and [ITIs contact directory](https://raichur.nic.in/en/department/iti-contact-en/) | 25 centre–trade records for Raichur, Manvi, Mudgal, Lingasugur, Devadurga and Maski. | Verify exact nomenclature, active intake, seats, fees, admission thresholds, accessibility and contacts. The directory describes acquisition of trade skills after SSLC in general. |
| [GTTC Lingasugur courses](https://raichur.nic.in/en/government-tool-room-and-training-centre-gttc-lingasugur/) and [centre contact](https://raichur.nic.in/en/public-utility/government-tool-room-and-training-centre-gttc-lingasugur/) | Two course records covering CNC Operator Turning and Diploma in Tool and Die Making. | Partial selection. Training schedules and admissions are unverified. |
| [Raichur Industries and Commerce](https://raichur.nic.in/en/industries-and-commerce/) and [KVIC PMEGP](https://kviconline.gov.in/) | One district-wide enterprise guidance record. | Guidance link only. Scheme eligibility, funding and application approvals require official confirmation. |
| [Raichur District Employment Exchange](https://raichur.nic.in/en/district-employment-exchange-office/) | One district-wide job-seeker referral. | No vacancy, apprenticeship slot, wage or placement claim. |
| [District skill office](https://raichur.nic.in/en/department/sel-contact-en/) | Human fallback link. | Ask the office to verify a provider or route. |
| [District Census Handbook, Raichur, 2011](https://www.censusindia.gov.in/nada/index.php/catalog/629) | Downloadable demographic context candidate with village- and town-level census data. Not loaded by the app. | Historical baseline. Reconcile boundaries and settlement identifiers before using it for planning, and verify current denominators. |
| [GOYN Raichur Youth Study in the official problem statement](https://drive.google.com/file/d/1EknS9FKePLjvZImwQyFvWWgIC9kqwzz0/view) | Aggregate context in the brief. | Organizer summary cites October 2024 findings and 2023 projections. The underlying respondent-level dataset was not used. |
| `synthetic_cohorts.csv` | 21 fictional weighted queries covering different areas, interests and barriers. | Synthetic by construction, not calibrated to census or survey figures. Do not infer real gaps or district demand. |

## Fields and refresh

`opportunities.csv` identifies each catalogue entry, title and theme, town if applicable, provider, type, primary source and optional verification link. A blank town means district-wide guidance rather than a named local training centre. The app’s Kannada wording and keywords are team-authored aids. Place labels refer to centres or user-selected areas, not geocoded catchments or travel distances.

`synthetic_cohorts.csv` uses fictional group counts, one inquiry phrase per group and a demo barrier. A local match requires a named centre in the same area among the returned local results. District-wide referrals do not count as local provision. Groups smaller than five are omitted from both the filtered tables and totals.

For any pilot, verify provider records before recruitment and agree who maintains them. Record batch, mode, language, eligibility source, fees, accessibility, verification date and upcoming intake. Add consented follow-up measures only after agreeing definitions, retention limits and collection procedures with district and community partners.
