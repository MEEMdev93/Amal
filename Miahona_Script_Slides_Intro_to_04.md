# Miahona Intelligent Agent: Presentation Script
### From the title slide to slide 04 (Four Models)

> Time: about 4 minutes. Speak slowly. Pause at each **/**.
> Words in **bold** are the key words to remember for each slide.

---

## Title slide: Miahona Intelligent Agent

Good morning, everyone. /
We are Group 9, and this is **Miahona Intelligent Agent**. /
Our goal is simple: to turn **business data** into **clear decisions**. /
It is an AI assistant that supports Finance with alerts and evidence.

**Key words:** data, decisions, Finance

---

## Meet the team

Our team has four members. /
Rayan, Maria, and Abdulaziz are **AI engineers** working on data science. /
Muaaz is our **domain and data expert**. /
One note before we start: the prototype uses **synthetic data**, and it **cannot approve payments**. It only gives advice.

**Key words:** 4 members, synthetic data, cannot approve payments

---

## Slide 01: Which invoice should Finance check first?

Our main question is: **which invoice should Finance check first?** /
When an approval is delayed, the payment is at risk. /
So we propose an assistant that works in Arabic and English. It **only reads** the data. It **flags the delay** and **shows the source**. /
Finance also asks: which vendors could strain cash flow in Q4, and how should we use the remaining budget? /
We start with one thing: **a payment alert**. Finance checks the evidence, then decides. /
Our pilot targets are:
- An alert **7 days** before the due date.
- A sourced answer in **60 seconds** or less.
- At least **80%** of questions answered without extra help.

**Key words:** check first, alert, 7 days, 60 seconds, 80%

---

## Slide 02: The largest overdue bill was 28 days late

Now, the data. /
We found **43 overdue invoices**, worth **3.61 million riyals** in total. /
**One invoice** alone was **26.6%** of that amount, and it was **28 days late**. /
The oldest invoice was **84 days late**. /
We used two datasets:
- **Finance data:** 2,933 records with 28 fields, and 304 empty cells.
- **Payment simulation:** 4,000 cases with 21 fields. About half were late, **52%**, and half were on time.

All data is synthetic, from Dynamics 365 tables and SharePoint documents.

**Key words:** 43 invoices, 3.61 million, 28 days, 84 days, 2,933 and 4,000

---

## Slide 03: We kept future payments out of training

Next, data preparation. /
The main rule was: **the model must not see the future.** /
First, we **removed 224 duplicate** finance rows. /
Second, we used only the information available **seven days before** the due date, the same moment the alert would fire. /
We trained and tested **in time order**, over three periods, with a **30-day gap** before each test. /
We also kept **4,000 cases** fully hidden for the final test: **2,000 normal** cases and **2,000 stress** cases. /
In the end, **11 fields became 19 inputs** for the model.

**Key words:** no future data, 224 duplicates, 7 days before, time order, 4,000 hidden cases

---

## Slide 04: Four models set the Phase 4 benchmark

Finally, our machine learning results from Phase 4. /
We built **four models**, one for each task:

1. **Payments:** **HGB**, a gradient boosting model, scored an F1 of **85.5%** on normal cases and **82%** under stress. It is a little weaker under stress.
2. **Spending:** **Ridge regression** was off by about **22,000 riyals** on average. The costs are simulated, so we read this with care.
3. **Customers:** **Gaussian Mixture** grouped 320 customers with a score of **0.42**. But the groups look like a simple balance rule.
4. **Invoices:** **Isolation Forest** finds unusual invoices. It scored **0.86**, but that only shows the results are stable, because we have no confirmed labels.

These four models are our **benchmark**. Next, we compare them with **neural networks** on the same new cases.

**Key words:** HGB 85%, Ridge 22K, Gaussian 0.42, Isolation Forest 0.86, benchmark

---

## Quick review card (read this before you present)

| Slide | One idea | Main number |
|---|---|---|
| Title | Data into decisions | — |
| Team | 4 members, synthetic data | — |
| 01 | Which invoice first? | 7 days / 60 sec / 80% |
| 02 | Biggest late bill | 28 days, 3.61M, 26.6% |
| 03 | No future data | 224 duplicates, 11 to 19 inputs |
| 04 | Four ML models | HGB 85.5% F1 |

**Transition to slide 05:** "Now let's look at how the neural networks were designed."
