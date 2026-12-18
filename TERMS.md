# Terms of Service

**Last updated: 18 December 2026**

Thank you for using **LLM7.io** (the **“Service”**). By accessing or using the Service, you agree to these Terms of Service (the **“Terms”**). If you do not accept all of the Terms, do not use the Service.

-----

## 1\. Who we are

“**We**”, “**us**”, and “**our**” mean the operators of LLM7.io. “**You**” means the person or organisation using the Service.

-----

## 2\. Description of the Service

  - LLM7.io is an educational and research-oriented service for experimenting with large language models, studying how they behave, and learning how to interact with them programmatically through a web UI and API.
  - The Service is not offered as a managed production inference platform, a guaranteed model-hosting service, or a guaranteed direct-access service to any particular model, provider, endpoint, capacity, or output.
  - Access to the API requires an **API token** issued via **dash.llm7.io**. Pay-as-you-go usage is charged at the applicable model rates and is subject to available account balance, request rate limits, model availability, service capacity, fair-use calculations, and abuse-prevention controls.
  - Existing **Pro** subscribers retain their applicable subscription terms. Pro is closed to new subscriptions. The legacy Pro plan is $12/month, with a dynamically managed token allowance calculated across the monthly billing period, including usage relative to the percentage of the billing period that has elapsed. It is subject to model availability, service capacity, fair-use calculations, and abuse-prevention controls, and includes up to **25 text requests/s**, **1,500 text requests/min**, and **15,000 text requests/hour**, plus JSON mode, function calling, and Pro models.
  - To improve Service performance, reliability, and abuse-prevention, we may temporarily cache responses for up to **five (5) minutes**. During that period, if the same authenticated user, account, or API token submits an identical request, the Service may return the previously generated response exactly as originally provided, without reprocessing, regenerating, updating, or otherwise modifying it. Cached responses are treated as normal Service responses and may be counted and billed in the same way as non-cached responses, including for applicable request, token, quota, rate-limit, subscription, or usage-balance calculations.
  - **Prompt caching.** Certain models or upstream providers may support prompt caching, context caching, or similar mechanisms that allow previously processed input to be reused. The Service may dynamically route requests across different upstream providers, endpoints, or infrastructure, including consecutive requests made to the same model. As a result, previously cached content may not be available for subsequent requests. Prompt caching is provided on a best-efforts basis, and we do not guarantee its availability, continuity, retention period, cache read or write operations, or any associated reduction in token usage or cost, even where the selected model supports such functionality.
  - **Features, limits, models, and pricing may change at any time** without notice.
  - The Service is intended for education, experimentation, development, and research. It is **not** for life-critical, safety-critical, emergency, production, or other uses where stable, uninterrupted, or guaranteed model access is required.

-----

## 3\. Accounts, API tokens, and security

  - If you use **`dash.llm7.io`** to issue access tokens for **LLM7.io**, you must keep those tokens **secret** and **secure**. Tokens are issued to the account holder and are non-transferable, except where we have expressly approved a resale, redistribution, embedded integration, or other downstream-access arrangement in writing.
  - Each account is for one user or organisation. You must not create, use, or coordinate multiple accounts, identities, API tokens, payment profiles, or similar arrangements to bypass or increase Service limits, including concurrent request limits, rate limits, token quotas, usage caps, billing requirements, abuse-prevention controls, or other technical or commercial restrictions.
  - We may **rate-limit**, **suspend**, or **revoke** tokens to protect the Service from abuse.
  - You are responsible for all activity performed using your tokens or account.
  - You agree to receive **transactional/service emails** required to operate your account (e.g., authentication, security, incident or material-change notices). **Optional product updates/announcements** are sent only with your **consent** or, where permitted by law, under **legitimate interests** with a clear **opt-out** (an unsubscribe link is included in every such email).

-----

## 3A\. Resale, redistribution, and downstream access

  - You must not resell, redistribute, sublicense, broker, white-label, share, pool, proxy, gateway, embed, or otherwise make the Service available to third parties as part of another product, service, application, API, platform, workflow, or commercial arrangement unless we have given prior written approval.
  - To request approval, contact **[support@llm7.io](mailto:support@llm7.io)** and identify the account and API token proposed for the arrangement, the intended service level or tier, the expected request and token volumes, the access model for downstream users or customers, the technical integration or resale structure, billing and support responsibilities, and any compliance or abuse-prevention controls relevant to the proposed use.
  - Approved resale or downstream-access accounts may require a separate written agreement, additional account verification, separate pricing, usage reporting, customer-support commitments, compliance obligations, or other conditions. Approval is specific to the account, token, service level, and arrangement we approve, and may not be transferred or expanded without further written approval.
  - Standard accounts and API tokens are limited by user or organisation. Until we approve a resale or downstream-access arrangement and configure any applicable account-specific limits, you must not use standard user limits to serve multiple unrelated third parties, avoid rate limits, aggregate demand, or otherwise bypass the Service's quota, fair-use, billing, or abuse-prevention systems.
  - Where we approve a resale or downstream-access arrangement, we may manually adjust rate limits, quotas, usage controls, or other technical limits for the approved account at our discretion. Any such adjustment is not a guarantee of capacity, uptime, model availability, latency, throughput, or continued access.
  - You remain responsible for all use of the Service through your approved arrangement, including downstream user activity, compliance with these Terms, applicable laws, sanctions and export-control restrictions, billing obligations, and responding to abuse, security, or support issues.

-----

## 4\. Accuracy, limitations, and your responsibility

  - Large language models can generate **inaccurate, incomplete, misleading, or fabricated** content (“**hallucinations**”).
  - Outputs may be **outdated** or otherwise unreliable. **Do not** treat outputs as legal, medical, financial, or other professional advice.
  - **You must independently verify** any critical output before relying on it. **You use the Service at your own risk.**

-----

## 5\. Acceptable use

You agree **not** to:

  - Violate any applicable laws or third-party rights.
  - Use the Service to create or disseminate malware, exploit minors, incite violence, or otherwise cause harm.
  - Attempt to bypass security, rate limits, usage caps, or payment requirements.
  - Use multiple accounts, tokens, payment profiles, or coordinated users to evade or increase any Service limit, quota, fair-use rule, billing requirement, or abuse-prevention control.
  - Resell, redistribute, sublicense, broker, white-label, share, pool, proxy, gateway, embed, or otherwise provide third-party or downstream access to the Service without the prior written approval required by Section 3A.
  - Use payment details, cards, bank accounts, direct debit details, billing accounts, payment links, or other payment methods that do not belong to you or to the organisation you validly represent, unless we have expressly approved that arrangement in writing.
  - Allow another person to pay for your account, or pay for another person's account, in a way that hides or misrepresents the true payer, account holder, beneficial user, billing relationship, or source of funds.
  - Engage in or assist payment fraud, chargeback fraud, identity fraud, stolen-card use, unauthorised direct debit use, false billing information, payment-link misuse, money-laundering activity, or other billing abuse.
  - Misrepresent output as human-generated where disclosure is legally required.
  - Scrape or bulk-harvest in ways that degrade or disrupt the Service.

We may suspend or terminate access for suspected violations.

-----

## 6\. User content, intellectual property, and derived data

  - You retain any rights you lawfully hold in the content you submit to or receive through the Service, including prompts, messages, files, and model outputs (**"User Content"**).
  - You grant us a **worldwide, royalty-free, non-exclusive licence** to process User Content for the operation, maintenance, security, improvement, development, evaluation, and research of the Service and related technologies, subject to applicable law and our Privacy Policy.
  - Where lawfully permitted, we may create aggregated, anonymised, statistical, and other non-identifying datasets derived from interactions with the Service (**"Derived Data"**).
  - We retain all rights and interests we lawfully acquire in Derived Data, including datasets, compilations, analytics, benchmarks, and related intellectual property.
  - We may retain, use, develop, commercialise, license, distribute, and transfer Derived Data for research, analytics, artificial intelligence and machine learning development, and other lawful commercial purposes.
  - Rights granted under this section may be transferred or sublicensed to the extent necessary for these permitted purposes.
  - You must ensure that you have the necessary rights to submit User Content and that its submission does not infringe third-party rights. You should not submit special category data or other sensitive personal data unless it is necessary for your lawful use of the Service.
  - Nothing in this section limits your statutory data protection rights or grants us ownership of third-party intellectual property.

-----

## 7\. Data collection & privacy

Our privacy practices are described in **[PRIVACY.md](./PRIVACY.md)**, which is **incorporated by reference** into these Terms.

  - We process personal data needed to provide and protect the Service (e.g., email via Google OAuth, token/usage data, security logs) and Service interaction data (e.g., prompts, model responses, and associated technical metadata) for the purposes described in Section 6 and PRIVACY.md.
  - We use Cloudflare as our processor for hosting, storage, networking, and security as described in PRIVACY.md.
  - We **do not sell** personal data. This does not preclude the use, commercialisation, licensing, distribution, or transfer of genuinely anonymised or aggregated information that does not constitute personal data under applicable data protection law, as described in Section 6.
  - Retention and your rights (access, deletion, objection, etc.) are set out in PRIVACY.md.

-----

## 8\. Third-party services and models

  - The Service may call, route to, experiment with, or host **third-party models or infrastructure** as part of its educational and research-oriented functionality. We are not responsible for third-party services’ availability, security, or content.
  - Your use of any third-party service may be governed by that party’s terms and privacy policy.
  - If an upstream provider, platform, model operator, infrastructure provider, or other third-party service detects or reasonably suspects abuse, policy violations, prohibited content, technical misuse, fraud, or other non-compliant activity in connection with your request, message, account, API token, or downstream use, the relevant request or message may be rejected, blocked, filtered, rate-limited, or otherwise not processed. If that provider imposes penalty fees, abuse fees, safety-review charges, excess-use charges, compliance charges, or other related costs on us in connection with your activity, we may deduct or apply those amounts against your LLM7.io account balance, promotional credits, subscription allowance, usage allowance, or other account allowance, or otherwise charge them to your account where permitted by law.
  - All third-party names, logos, trademarks, service marks, model names, provider names, and media materials are the property of their respective owners, and their display does not imply endorsement, sponsorship, or affiliation unless expressly stated.

-----

## 9\. Availability and changes

  - The Service is provided on a **best-efforts** basis. We do **not** guarantee **uptime**, **latency**, **throughput**, **prompt caching**, **cache hit rates**, **continuity of upstream provider routing**, or availability of any particular **model** or **feature**.
  - Access to specific models, providers, endpoints, response speed, capacity, or output characteristics is **not guaranteed**. Paid subscriptions route to available models; if third-party or upstream models are unavailable, responses may be degraded or unavailable.
  - Any API, routing, model-selection, or response-generation functionality is provided to support education, research, experimentation, and development, and should not be relied on as a guaranteed substitute for a direct commercial relationship with any model provider.
  - We may **modify, replace, or withdraw** models and features at any time. We continuously work to improve availability, but models may be temporarily or permanently unavailable.

-----

## 10\. No warranties

The Service is provided **“as is”** and **“as available”**, **without warranties of any kind**, whether express or implied, including **merchantability**, **fitness for a particular purpose**, **non-infringement**, and **accuracy, reliability, completeness, or timeliness** of outputs.

-----

## 11\. Limitation of liability

To the **maximum extent permitted by law**, we and our officers, employees, agents, and contributors will **not** be liable for any **indirect**, **incidental**, **special**, **consequential**, or **punitive** losses or damages, or for **loss of profits**, **revenue**, **data**, or **business interruption**, arising out of or related to your use of (or inability to use) the Service, even if advised of the possibility of such damages.

Nothing in these Terms excludes or limits liability for **death or personal injury caused by negligence**, **fraud or fraudulent misrepresentation**, or any other liability that **cannot lawfully be limited or excluded**.

-----

## 12\. Indemnity

You agree to **defend, indemnify, and hold harmless** us and our contributors from any claims, damages, liabilities, costs, and expenses (including reasonable legal fees) arising from:  
(a) your use of the Service; (b) your breach of these Terms; or (c) your violation of third-party rights or applicable law.

-----

## 13\. Term, suspension, and termination

  * These Terms apply while you use the Service.
  * We may **suspend, restrict, or terminate** access **at any time and at our sole discretion**, including (but not limited to) cases of:
      * **security risks**, **suspected fraud**, **abuse**, or **unreasonable or non-meaningful usage** as determined **automatically or manually** by our internal systems, partner systems, or administrators;
      * **operational**, **legal**, or **compliance** reasons.
  * If we detect or reasonably suspect payment fraud, unauthorised use of a payment method, third-party payment misuse, account farming, limit evasion, or related abuse, we may automatically or manually restrict, suspend, or permanently disable the relevant accounts, API tokens, API keys, payment profiles, subscriptions, balances, and related access to the Service and APIs, including associated or linked accounts.
  * Where we restrict, suspend, or terminate access because of detected or reasonably suspected fraud, unauthorised payment activity, sanctions evasion, or serious abuse, our decision may be final and we are not required to provide reinstatement, compensation, technical details about our detection systems, or an internal appeal process, except where applicable law requires otherwise.
  * Where permitted or required by law, we may preserve relevant information and disclose or report suspected fraud, unauthorised payment activity, or other unlawful activity to law enforcement, courts, regulators, payment processors, card networks, banks, financial institutions, fraud-prevention services, and other competent authorities or affected parties.
  * Access may be limited or permanently withdrawn **without notice or compensation**.
  * Upon termination, your right to use the Service ceases immediately; sections that by their nature should survive (e.g., 6–12, 15, and 18) will continue to apply.
  * **Monitoring and Abuse:** We reserve the right to monitor usage patterns to detect **abuse** or **technical misuse** of the Service. This includes, but is not limited to, sending high-entropy, pseudo-random, or nonsensical inputs that appear intended to overload, disrupt, or degrade the Service performance without a legitimate purpose. If we determine, in our sole discretion, that you are engaging in such abusive behavior, we may **suspend or terminate** your access immediately. In the event of termination for **misuse** or **breach** of this section, you forfeit any prepaid fees, and **no refund** will be issued, subject to applicable law.

-----

## 14\. Pay-as-you-go and legacy subscription billing

  - Pay-as-you-go balance can be topped up via **dash.llm7.io**. Existing monthly **Pro** subscriptions continue under their applicable terms, including the limits described in Section 2; new Pro subscriptions are not available.
  - **Cached and uncached input pricing.** Where separate pricing is displayed for cached input tokens, cache reads, or cache writes, such pricing applies only to usage that qualifies for the corresponding pricing category. The availability or display of cached-token pricing does not guarantee that any particular request will benefit from prompt caching. Repeated, identical, or substantially similar input, including previously submitted conversation history and context, may be processed and billed at the applicable uncached input rate on each request. The absence of a cache hit or an anticipated caching discount does not, in itself, constitute a billing error. Nothing in this provision limits your right to dispute incorrectly calculated charges or any rights you may have under applicable law.
  - You must provide accurate billing information and use only payment methods that belong to you or to the organisation you validly represent. This includes cards, bank accounts, direct debit details, billing accounts, Stripe or other processor-hosted payment links, and any other payment instrument or payment arrangement used to purchase or top up the Service.
  - You must not use another person's or organisation's payment method, bank card, payment link, billing profile, Stripe account, direct debit details, bank account, or source of funds to pay for your account, unless we have expressly approved that arrangement in writing before payment is made. General permission from the payment method owner may not be sufficient if the arrangement misrepresents the true account holder, payer, beneficial user, billing relationship, or source of funds.
  - We may decline, delay, review, reverse, refund, suspend, or cancel a payment, subscription, top-up, referral credit, promotional credit, or account access where payment information is incomplete, inconsistent, disputed, charged back, high-risk, unauthorised, or reasonably suspected to involve third-party payment misuse, fraud, sanctions evasion, account farming, limit evasion, or other abuse.
  - We may update prices, subscription limits, or features. Changes apply on renewal or as otherwise notified.
  - Taxes may apply. The refund rules below are subject to any mandatory consumer protections in your jurisdiction. Nothing in these rules limits any refund or cancellation rights that cannot be waived under applicable law.
  - **Pro subscription refunds:** Only your **first Pro subscription payment** is eligible for a refund, and you must request the refund **within fourteen (14) days of that payment**. The refund is calculated as the amount paid **minus the actual expenses we incurred in providing the Service to you** during the subscription period covered by that payment. Renewal payments and any subsequent Pro subscription payments are not refundable under this policy.
  - **Balance top-up refunds:** You may request a refund of a paid balance top-up **only within fourteen (14) days of that top-up payment**. Only the **unused portion of that payment** is eligible for a refund. Amounts already spent on **API requests or other Service usage are non-refundable**. Any applicable **payment gateway fees are deducted** from the unused amount. After these deductions, the **minimum refund amount is US$1.00**, and the **maximum refund amount is US$490.00 per top-up payment**. If the remaining refundable amount is less than US$1.00, no refund is available under this policy.
  - To request a refund under either policy, contact **[support@llm7.io](mailto:support@llm7.io)** within the applicable fourteen-day period.
  - If your account has no activity for **six consecutive months**, we may apply an inactive-account balance reduction to help cover continued storage and maintenance of archived account-related records, including usage statistics, account technical metadata, and other data associated with operating, securing, and maintaining the account. For this purpose, **activity** means either a successful authentication to your account or an API request authenticated with your account credentials.
  - After the six-month inactivity period, the remaining account balance may be reduced by **10% per day**, calculated against the remaining balance at the time of each reduction. The reduction will stop if activity resumes. If the remaining balance reaches **US$0.10 or less**, we may reduce the remaining balance to **US$0.00**. This reduction will not create a negative balance and applies only to the account balance, subject to any non-waivable rights you may have under applicable law.

-----

## 14A\. Referral Programme

  - The **Referral Programme** may allow an existing account holder to share a unique referral link with a person who has not previously registered for the Service. A referral is recorded only when the new account is created using a valid saved referral link. We may reject, reverse, freeze, or not award a referral at our discretion where we reasonably suspect fraud, self-referral, account farming, payment abuse, chargebacks, or a breach of these Terms.
  - Subject to these Terms, a qualifying referred user may receive promotional API credit equal to **20% of their first successful balance top-up**. The referring user may receive promotional API credit equal to **10% of each successful balance top-up** made by that referred user.
  - Referral credits are promotional credits for use with the LLM7.io API only. They have no cash value; are not money, deposits, stored value, or transferable property; and cannot be withdrawn, transferred, exchanged, sold, redeemed for cash, or refunded. This does not restrict any non-waivable statutory rights relating to the original payment used to purchase a top-up.
  - The Referral Programme is currently intended to be reviewed on **30 August 2026**. We may modify, suspend, terminate, limit, withhold, or withdraw the Programme or any promotional credit at any time without prior notice, subject to applicable law.

-----

## 15\. Export controls and sanctions

You must comply with all applicable **export control**, **trade control**, and **sanctions** laws and regulations, including those administered or enforced by the United States, the United Kingdom, the United Nations, the European Union, and any other authority with jurisdiction over you or your use of the Service.

You may not access, use, purchase, receive, resell, make available, or otherwise benefit from the Service if you are:

  - located in, ordinarily resident in, organised under the laws of, or acting on behalf of a country, region, government, entity, or person subject to applicable sanctions, embargoes, or export restrictions;
  - included on, owned or controlled by, or acting on behalf of any person or entity included on a restricted-party list, including lists maintained by the U.S. Office of Foreign Assets Control, the U.S. Bureau of Industry and Security, the U.K. Office of Financial Sanctions Implementation, the U.K. Export Control Joint Unit, the United Nations, or the European Union; or
  - otherwise prohibited from receiving or using the Service under applicable law.

You must not use **VPNs**, **proxies**, **relays**, **resellers**, **API gateways**, **embedded integrations**, **mirrors**, or any other technical or commercial arrangement to bypass, obscure, or evade these restrictions, or to provide access to the Service for users, customers, beneficial owners, or end recipients who are subject to them.

If you use the Service as part of another product, service, application, API, platform, or workflow, you are solely responsible for implementing and maintaining appropriate controls to prevent access by restricted countries, regions, persons, entities, and end users, and to ensure that your use and any downstream use complies with applicable sanctions, export-control, and trade-control laws. We may suspend, restrict, or terminate access immediately where we believe such laws or restrictions may be implicated.

-----

## 16\. Changes to these Terms

We may update these Terms from time to time. **Changes take effect immediately** upon posting the revised Terms. For **material changes**, we will provide reasonable notice (e.g., in-product notice or email). If you continue using the Service after changes are posted, you **accept** the revised Terms.

-----

## 17. Governing law and jurisdiction

These Terms and any dispute or claim (including non-contractual disputes) are governed by the laws of **England and Wales**. The courts of **England and Wales** shall have **exclusive jurisdiction**.

-----

## 18. Assignment and business transfers

We may assign or transfer these Terms and our rights and obligations under them, in whole or in part, in connection with a merger, acquisition, restructuring, change of ownership, sale of assets, or other business transaction, subject to applicable law.

Such a transaction may include the transfer of the Service, its infrastructure, intellectual property, databases, lawfully held datasets, Derived Data, and associated contractual rights.

Any transfer of personal data remains subject to applicable data protection law and our Privacy Policy. Nothing in this section affects your mandatory statutory rights.

-----

## 19. Contact

**LLM7.io** Email: **[support@llm7.io](mailto:support@llm7.io)**

-----
