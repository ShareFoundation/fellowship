/*
  SHARE Fellowship — all website content lives in this one file.

  HOW TO ADD A NEW YEAR
  1. Copy the whole "2026" block below.
  2. Paste it under it and change "2026" to "2027".
  3. Change the fellows inside it.
  The year button appears on the website by itself. The newest year opens first.

  HOW TO ADD OR CHANGE A FELLOW
  - id:          short name for the link, lowercase, no spaces (e.g. "ana-petrovic")
  - name:        full name
  - photo:       path to a photo, e.g. "images/fellows/2026/ana-petrovic.jpg"
                 (leave "" if there is no photo; the profile then shows text only)
  - from:        city / country or organisation (short)
  - projectTitle: title of the fellowship project
  - bio:         short biography, written between `backticks`
  - project:     project description, written between `backticks`
                 In bio and project: leave an empty line between paragraphs.
                 Start a line with "## " to make it a small subheading.
                 Web addresses (https://...) become clickable links.
  - outputUrl:   link to the final output ("" hides the button)
  - outputLabel: text on the button, e.g. "Read the final report"

*/

window.FELLOWSHIP = {
  /* The "About the Fellowship" page (header button). Opens at #about. Blank line = new paragraph. */
  about: {
    title: "About the Fellowship",
    text: `Digital security in the Western Balkans is no longer only a technical concern. Journalists, activists and civil society organisations face spyware and invasive surveillance, online harassment, technology-facilitated gender-based violence, and coordinated disinformation campaigns, increasingly amplified and driven by AI tools. Weak enforcement of existing laws, media capture and shrinking civic space make these threats harder to resist, and their effects reach beyond those directly targeted. These kinds of activities and projects can raise awareness and help with digital rights challenges to be solved or prevented.

The Digital Security Fellowship brings together a group from across the Western Balkans to examine digital security challenges and respond to them. Over the course of several months, fellows from the Western Balkans have the opportunity to work extensively with SHARE Foundation mentors to develop and publish their projects, which can be of great value to the online community.

The Fellowship programme combines workshops, mentoring and individual research to build practical skills and a deeper understanding of the threats shaping our digital environment. Our aim is to support a regional network of people who can recognise risks, help protect their communities and continue working together long after the Fellowship ends.

# 2026: the first edition

The Fellowship was designed as a programme lasting several months and divided into different phases. During the first phase, a larger group of selected participants took part in online knowledge-sharing sessions aimed at expanding their knowledge related to digital security and research process and helping them develop their project ideas. All participants had the opportunity to pitch their ideas and projects to SHARE Foundation mentors. After reviewing all the proposals, the most promising fellows and projects were selected to move forward to the next phase, the development of the proposed ideas. The fellows were then matched with SHARE Foundation mentors and spent the next few months working together on developing their projects. At the end of the programme, all fellows came together to present their work and share their experiences. This was a valuable learning opportunity for everyone, as they were able to exchange ideas, give feedback to one another and further improve their projects.`
  },

  years: {
    "2026": {
      intro: "",
      fellows: [
        {
          id: "ahmed-rovcanin",
          name: "Ahmed Rovčanin",
          photo: "",
          from: "",
          projectTitle: "Cyber Shield: Turning Security Awareness Into a Habit",
          outputUrl: "https://cybershield.zip",
          outputLabel: "See the final output",
          bio: `Ahmed Rovčanin is a cybersecurity analyst and digital security specialist with seven years of experience protecting high-risk organizations and the people who depend on them. His work covers incident response, digital forensics, threat intelligence, and security engineering, including cases involving advanced threats and targeted spyware.

He has built detection pipelines from scratch and designed identity and access frameworks. He has also written operational security protocols and emergency communication setups for teams working in hostile environments, and he enjoys turning complex technical risk into controls people will actually follow.

He is a vetted member of CiviCERT, an affiliated specialist with the Cyber Security Excellence Centre, and a participant in the Zeroth Cloud Security Analyst Programme supporting civil society.

As a 2026 SHARE Foundation Digital Security Fellow, he built Cyber Shield (https://cybershield.zip), a mobile, gamified security awareness platform for journalists, NGOs, and high-risk groups, turning security into a daily habit instead of a one-off training.`,
          project: `A project by Ahmed Rovčanin, SHARE Foundation Digital Security Fellowship 2026

Most organizations invest in technical defenses, yet people still make security decisions every day: opening messages, approving login requests, sharing files, working under pressure. Traditional awareness training doesn't keep up. It is too long to absorb, too infrequent to stay relevant, and it tests what people know rather than what they do when something looks wrong. For journalists, NGOs, and other high-risk groups, that gap can mean compromised sources, lost investigations, or real danger for the people involved.

Cyber Shield (https://cybershield.zip) is Ahmed's answer: a mobile-first security awareness platform built around short, practical learning that fits into a busy day and keeps coming back. The approach is less training, more practice. Users learn a concept in a few minutes, test it against realistic situations, get reminded before they forget it, and see their progress build over time.

## From research to product

Ahmed started the fellowship with research into continuous security awareness. By the end, it had grown into a working platform that is close to production-ready, with a mobile app for learners and a central administration console for organizations. The work covered the whole path from idea to usable product: learning formats, engagement mechanics, organization onboarding, and management tools.

## What users get

The app combines quick recaps, nano-lessons, flashcards, and interactive quizzes that explain why an answer is right or wrong. The goal is to build reflexes, so the right response feels instinctive when it matters. Streaks, points, badges, weekly challenges, and leaderboards keep people coming back, because the point is sustained habit, not novelty.

## What organizations get

Teams join through an access code that links learners to their organization, training path, and leaderboard, and anonymous mode stays available for those who prefer it. The administration console lets organizations manage content around the threats most relevant to their people, run targeted campaigns, send reinforcement messages and see participation and progress, so they know where support is needed.

## Built from the field

Cyber Shield grew out of Ahmed's hands-on experience supporting people in sensitive, distributed, and high-risk environments, where one mistake carries consequences far beyond an IT ticket. It is designed for journalists and media workers, NGOs and civil society groups, distributed teams with limited security resources, and high-risk communities.`
        },
        {
          id: "anja-vucinic",
          name: "Anja Vučinić",
          photo: "",
          from: "",
          projectTitle: "The question of Gender-based digital violence (GBDV) in Montenegro's DSA implementation",
          outputUrl: "files/2026/gender-based-digital-violence-in-montenegro.pdf",
          outputLabel: "View full project",
          bio: `Anja Vučinić is a Montenegrin lawyer and researcher specialising in intersectional research in human rights, gender equality and digital governance. She holds a Bachelor of Laws from the Faculty of Law, University of Belgrade (2017–2021), and a Master's degree in Human Rights and Democracy in South-East Europe (ERMA) co-founded by the University of Bologna and the University of Sarajevo (2023–2024).

She started her professional career as a legal trainee at the Law Office "Jasavić & Šabović" in Podgorica. As well, she worked with regional NGOs, including NF Civic Alliance and Women's Rights Centre in Podgorica, and the Child Rights Centre and the Center for Women's Studies in Belgrade. She began working as an independent researcher in 2024 for the University of Sarajevo and the Global Campus of Human Rights, and later as a legal researcher in a regional project on gender-responsive budgeting in Montenegro, led by the Women’s Rights Centre, Kosovo Women's Network and the Austrian Development Agency. From October 2025 to March 2026, she was a Trainee at the Council of Europe's Gender Equality Unit (DGII) in Strasbourg, where she focused on projects concerning capacity building on gender equality in Western Balkans and Eastern Partnership countries.

She has authored several publications, including: two case studies on gender-based digital violence in the Republic of Serbia, published by the University of Sarajevo (2024 and 2026); a research report on costing specialised services for women victims of violence in Montenegro (2026); and the article "Right to peace: Coexistence and significance of inclusive memorialisation", published by YIHR Montenegro and CK13 Novi Sad (2025).

In 2026, in recognition of her contribution to gender equality and women's rights, she was personally invited by the French Ministry for Europe and Foreign Affairs to represent Montenegro in its prestigious Future Leaders Invitation Programme (PIPA) for young leaders across the Mediterranean region.`,
          project: `Gender-based digital violence (GBDV) still presents a persisting challenge to women's and girls' online safety across the Western Balkans, as shown by the regional Telegram case, involving mass non-consensual sharing of women's intimate content. In Montenegro, GBDV is a repeating and deeply rooted phenomenon, particularly targeting women politicians, journalists and activists, as well as all women and girls in general. In addition, media outlets play a huge role in normalising and relativising GBDV, as they contribute to spreading online misogynistic speech and fabricated sexualised content, therefore contributing to ongoing secondary victimisation of victims of GBDV.

Montenegro has achieved significant normative progress in aligning its legal and regulatory framework with the EU acquis and other international standards, particularly by passing the 2023 Criminal Code amendments which criminalise misuse and the 2026 Law on Gender Equality, which defines GBDV and prohibits discrimination on the Internet, through ICTs, public and private life or media. However, the implementation of these norms remains poor. This research determines the main challenges that hinder the effective implementation: a considerable gap between GBDV cases reported to the police and final judgments, absence of sex-disaggregated data despite a legal obligation, no specific guidelines for handling cases of GBDV for prosecutors or police officers, no specialised training addressing GBDV comprehensively, and a lack of specialised learning curricula on GBDV against women and girls. For this reason, women and girls in Montenegro often seek help alone, by directly reaching out to platforms or women's civil society organisations (WCSOs).

The article argues that the mechanisms regulated by the EU Digital Services Act (DSA) can offer an additional layer of protection and a path to redress for women and girls victims of violence where institutional response falls short. In addition, as a regulatory and preventive instrument, the DSA qualifies GBV as a systemic risk in the online environment that very large platforms and search engines have to regularly and timely identify, assess and mitigate. As a regulatory act, the DSA can facilitate effective implementation of the EU Directive on combating VAW, the AI Act, the Istanbul Convention, the Victims' Rights Directive, and CEDAW, by turning substantive rights into timely removal of harmful content and platform accountability. However, these mechanisms will be available to users and victims of GBDV in Montenegro only once Montenegro accedes to the EU. Until then, competent authorities in Montenegro can take measures to strengthen their institutional response to GBDV, conduct preparatory activities, develop and institutionalise coordination mechanisms, and build the capacities necessary for the effective DSA transposition in Montenegro. Finally, the research develops recommendations targeting the legal and regulatory framework, individual access to DSA mechanisms, Montenegro's contribution to the assessment and mitigation of systemic risk, data collection, funding, and monitoring and evaluation, with the aim of ensuring that Montenegro enters the EU with an institutional response capable of guaranteeing women and girls effective protection and access to justice in the digital environment.`
        },
        {
          id: "arlis-alikaj",
          name: "Arlis Alikaj",
          photo: "",
          from: "",
          projectTitle: "Practical Digital and Field Security Guide for Environmental Reporters and Activists",
          outputUrl: "",
          outputLabel: "See the final output",
          /* Several downloads, shown in groups instead of one big button */
          outputsTitle: "Download the toolkit",
          outputs: [
            { group: "English", links: [
              { label: "Screen version", url: "files/2026/arlis-alikaj/toolkit-english.pdf?v=3" },
              { label: "A5 print", url: "files/2026/arlis-alikaj/toolkit-english-a5-print.pdf?v=3" },
              { label: "A4 booklet print", url: "files/2026/arlis-alikaj/toolkit-english-a4-booklet-print.pdf?v=3" }
            ] },
            { group: "Albanian", links: [
              { label: "Screen version", url: "files/2026/arlis-alikaj/toolkit-albanian.pdf?v=3" },
              { label: "A5 print", url: "files/2026/arlis-alikaj/toolkit-albanian-a5-print.pdf?v=3" },
              { label: "A4 booklet print", url: "files/2026/arlis-alikaj/toolkit-albanian-a4-booklet-print.pdf?v=3" }
            ] }
          ],
          bio: `Arlis Alikaj is an investigative journalist, environmental researcher, and activist from Albania. He leads the Environmental Center for Study and Implementation (Qendra Mjedisore Për Studime dhe Zbatime), works with Aleksandër Xhuvani University in Elbasan, and is a member of the OSCE-supported Consultative Group against Environmental Crimes in Albania. His work focuses on environmental protection, local democracy, digital security, and human rights in the Western Balkans.

Over the years, Arlis has reported on environmental crimes, illegal logging, river pollution, and ecological damage in protected places like Shebenik-Jabllanica National Park and the Shkumbin River valley. His reporting also covers gender equality and the challenges facing young people in rural communities. His work has been published by regional and international media, including Transitions Online and VOICES Magazine.

Arlis has participated in programs like the DW Akademie Young Media Makers Fellowship and the European Fund for the Balkans Investigative Journalism Programme. Through his work, he helps local journalists and community activists protect their confidential sources and stay safe online and in the field.`,
          project: `## Overview

Journalists and activists in the Western Balkans face real safety risks when reporting on environmental damage, such as illegal logging and river pollution. Working in remote locations and reporting on powerful interests can lead to online harassment, digital spying, or physical threats. Many local reporters and youth groups in Albania do not have access to simple, practical security guidelines. To solve this problem, this project creates a bilingual (Albanian and English) security guide built specifically for environmental reporters and local activists.

## Main Features

Developed during the SHARE Foundation Digital Security Fellowship 2026, the guide offers easy, step-by-step advice on:

1. Risk Assessment: How to spot risks before going into the field and how to plan safer field trips.

2. Secure Communication and Source Protection: Clear guides on using encrypted tools like Signal and Proton, browsing safely with Tor, and keeping notes and sources protected.

3. Field Safety: Basic safety routines for working safely in remote nature zones.

4. Managing Online Threats: Practical ways to handle online harassment and keep personal information safe.

## Impact

By offering these tips in both Albanian and English, the project helps local journalists, student researchers, and community activists who lacked clear safety materials in their language. The guide uses simple language and practical checklists that small newsrooms and local groups can use right away. This work helps protect environmental reporting across the region, making sure those who report on nature can safely protect themselves and their sources.`
        },
        {
          id: "fjolla-ramadani",
          name: "Fjolla Ramadani",
          photo: "",
          from: "",
          projectTitle: "Cybersecurity Awareness Among High School Students in Kosovo: Developing Practical Recommendations for Safer Online Behavior",
          outputUrl: "files/2026/fjolla-ramadani-final-output.pdf",
          outputLabel: "View full project",
          bio: `Fjolla Ramadani is an emerging cybersecurity professional and researcher from Kosovo whose interests lie at the intersection of information security, digital safety, online privacy, and human behavior. She studied Cybersecurity at the Faculty of Security Studies at the University for Business and Technology (UBT) in Prishtina, developing an academic foundation in understanding digital threats and the importance of protecting information and systems.

Her interests extend beyond the technical dimensions of cybersecurity to include digital literacy, security awareness, and governance, risk, and compliance (GRC). Through her professional development, she has explored areas including network security, penetration testing, and defensive security, while developing a broader interest in how technical knowledge, individual decisions, and institutional practices shape security in digital environments.

As a SHARE Foundation Fellow, Fjolla is conducting research titled “Cybersecurity Awareness Among High School Students in Kosovo: Developing Practical Recommendations for Safer Online Behavior.” Her project examines young people's understanding of common online risks and the practices they use to protect themselves online. By connecting cybersecurity awareness with everyday digital behavior, the research aims to translate security concepts into practical, accessible recommendations that can help high school students navigate online spaces more safely.

Fjolla's work reflects an interest in understanding cybersecurity not solely as a technical challenge, but also as an educational and societal concern. She is particularly interested in how accessible knowledge, informed decision-making, and awareness of digital risks can strengthen individual and collective resilience. Through her research, she contributes to ongoing efforts to foster safer online environments in Kosovo, with an emphasis on making cybersecurity knowledge relevant and usable for the people it is intended to protect.`,
          project: `As young people increasingly rely on digital technologies for education, communication, entertainment, and social interaction, understanding how to navigate online risks has become an essential part of digital literacy. For high school students, managing social media profiles, personal information, and online accounts often involves making security decisions independently. However, frequent use of digital platforms does not necessarily mean that young people know how to protect themselves effectively. This project explores cybersecurity awareness among high school students aged 15–19 in Kosovo, focusing on how they recognize online threats, understand digital risks, and approach the protection of their personal information and online accounts.

The research examines students’ awareness of common cybersecurity threats, including phishing, social engineering, online scams, and attempts to compromise accounts. It also considers everyday security practices, such as creating strong and unique passwords, using password managers, enabling two-factor or multi-factor authentication, and managing privacy settings. Particular attention is given to passkeys, account recovery options, and the steps users can take when an account is compromised. By exploring these areas, the project approaches cybersecurity as more than a technical discipline, emphasizing the relationship between knowledge, personal habits, and the practical decisions that shape online safety.

The study uses a qualitative, exploratory approach based on five semi-structured interviews with high school students, supported by a review of relevant literature and existing educational resources. The interviews explore students’ experiences, perceptions, and understanding of online safety, including how they respond to suspicious messages, secure their accounts, and navigate challenges related to privacy and digital security. The literature review provides additional context for examining these experiences and identifying relevant cybersecurity practices. The research does not seek to produce statistically representative conclusions about all high school students in Kosovo; rather, it aims to develop a focused understanding of the issues explored through the interviews.

A central output of the project is an accessible, youth-friendly educational leaflet that translates cybersecurity concepts into clear, practical recommendations. The resource focuses on helping young people apply protective measures in everyday situations, from verifying suspicious messages and strengthening passwords to enabling additional authentication, protecting personal information, maintaining account recovery options, and responding to potential account compromise. By prioritizing understandable explanations and actionable steps, the leaflet aims to make cybersecurity guidance more accessible to young people without requiring advanced technical knowledge.

Ultimately, the project connects cybersecurity awareness with digital literacy, youth empowerment, and the development of safer online environments. By exploring how young people understand digital risks and approach their own security, it seeks to inform practical guidance that supports more responsible and confident participation in digital spaces. Although the study is limited in scope, its focus on students’ experiences offers a valuable perspective on how cybersecurity education can address everyday challenges. The project emphasizes that safer online behavior depends not only on recognizing threats, but also on having the knowledge and practical guidance to respond to them effectively.`
        },
        {
          id: "lazar-covs",
          name: "Lazar Čovs",
          photo: "",
          from: "",
          projectTitle: "Cyber incidents",
          outputUrl: "projects/2026/lazar-covs/",
          outputLabel: "View full project",
          bio: `Lazar Čovs is a Serbian data specialist, investigative journalist and media trainer working at the intersection of journalism, digital security, OSINT, data analysis and public-interest storytelling. He currently works in strategic analytics and data science at the International Committee of the Red Cross, where he leads work on brand perception analytics, harmful narratives, social listening, risk monitoring and evidence-based recommendations for decision-makers.

Lazar spent five years with BBC World Service as a data and visual journalist, online producer, fact-checker and investigative reporter. His work combined data analysis, visual storytelling, open-source investigation and public accountability reporting, including investigations into exposed credentials, public-sector data leaks, digital rights, misinformation, COVID-19 data systems and institutional transparency.

He has also worked as a trainer and consultant with DW Akademie, BBC Media Action, OSCE-supported initiatives and other media-development organisations, designing and delivering trainings in data journalism, fact-checking, OSINT, digital and photo forensics, investigative techniques, media innovation and newsroom workflows. His technical background includes Power BI, Flourish, Python, R, SQL, mapping tools, social listening platforms and data visualisation.`,
          project: `Public institutions across the Western Balkans have faced a growing number of cyber incidents in recent years: ransomware attacks, data leaks, website compromises, phishing campaigns and disruptions of public digital services. These incidents are usually described after the most visible moment, when systems stop working, data appears online or citizens lose access to services. This project looks earlier in the chain of risk. It asks whether exposed official credentials — work email addresses, passwords, session data and other traces of institutional digital identity — may be an under examined enabling condition for phishing, account takeover, initial access and, in some cases, ransomware attacks.

The project found that more than 1,000 official email addresses and related passwords belonging to public officials and employees in Serbian public administration were publicly available online. Many of these addresses were used to register on private or insecure services such as social networks, dating platforms, classified-ad sites, games and forums. The deeper issue was not only weak passwords, but the institutional habit of treating official digital identity as an ordinary private email address.

The central question is: to what extent do exposed official credentials create measurable risk for public-sector compromise, and how can institutions identify and reduce that risk before it becomes an incident?

The methodology combines case-study analysis, desk research, incident mapping, expert interviews and safe, aggregated credential-exposure research. Sources include documented cyber incidents, public reporting, official statements, digital rights monitoring, breach-data search engines and credential exposure intelligence services such as LeakCheck and LeakPeek, as well as carefully handled information about known dumps, stealer logs and dark web sources. The work does not include logging into accounts, testing whether passwords are active, publishing personal data, naming individual employees, distributing leaked material or providing operational guidance for abuse.

The project treats exposed credentials as indicators of institutional risk, not as material to exploit.

The output is a standalone scrollytelling investigation supported by a regional incident map, visual explanations of the credential-risk chain, a methodology and ethics section, and practical recommendations. The intended audiences are public institutions, CERTs, regulators, journalists, civil society organizations and digital security trainers. The goal is to move the conversation beyond blaming individual users for bad passwords and toward institutional responsibility: stronger authentication, breach monitoring, safe reporting channels, password managers, phishing resilience, incident-response procedures and clearer rules for official email use.

Ultimately, the project argues that credentials are part of public digital infrastructure. When they leak, the risk is not only technical; it affects privacy, services and trust.`
        },
        {
          id: "marko-paloski",
          name: "Marko Paloski",
          photo: "",
          from: "",
          projectTitle: "GameWise",
          outputUrl: "projects/2026/marko-paloski/",
          outputLabel: "View full project",
          bio: `Marko Paloski is a Senior Systems Engineer from North Macedonia with a strong interest in internet governance, digital policy, cybersecurity, and the social impact of emerging technologies. His professional background in IT infrastructure and systems engineering, combined with his interest in public policy, allows him to explore the intersection of technology, governance, and society.

Marko is particularly interested in how digital governance frameworks, regulatory approaches, and multi stakeholder cooperation shape the development and use of the internet. He is passionate about meaningful youth participation in policymaking processes and ensuring that young people have the knowledge, skills, and opportunities to contribute to discussions about the future of the digital world.

His research interests include online safety, digital security, privacy, and the protection of children and young people in digital environments. Through research initiatives examining gaming platforms and their digital safety features, he explores issues such as data collection, privacy settings, account security, online communication, and exposure to online risks. His approach combines technical assessment with a broader understanding of the social, ethical, and governance challenges associated with digital technologies.

Beyond his professional and research interests, Marko is actively involved in youth engagement, leadership, and community initiatives. Through his involvement in Rotaract and public policy-related activities, he seeks to encourage collaboration, strengthen youth participation in decision-making, and contribute to addressing societal challenges.

Marko believes that an open, secure, and inclusive internet requires cooperation among governments, the private sector, civil society, academia, and young people. He aims to contribute to internet governance discussions and initiatives that promote digital rights, cybersecurity, responsible technology development, and a more inclusive digital future.`,
          project: `GameWise is a digital safety initiative designed to help parents and educators better understand the online games children play, how these games function, and the potential safety concerns they may pose. While gaming platforms provide opportunities for entertainment, creativity, learning, and social interaction, they can also expose children to risks such as cyberbullying, online scams, unwanted contact from strangers, inappropriate content, and privacy violations. Many parents and educators lack the technical knowledge needed to understand these risks and effectively use the safety features available.

The project aimed to bridge this knowledge gap by combining technical assessments of gaming platforms, practical testing, and feedback from parents and educators. Rather than focusing solely on general online safety recommendations, GameWise investigated how gaming platforms operate in practice and how their features and configurations can affect children's safety.

The research focused on three popular gaming platforms: Roblox, Minecraft, and Brawl Stars. The technical assessment involved examining their settings and configurations, privacy options, account security mechanisms, communication features, parental controls, application permissions, and data collection practices. The project also explored how accessible and effective these safety mechanisms are for users.

A key part of the methodology involved testing different user cases and scenarios to observe how platform features behave in practice. These scenarios explored potential risks, including interactions with strangers, suspicious behaviour, scams, cyberbullying, and exposure of personal information. The results were documented and compared across the three platforms to identify differences in their security features, available safeguards, and potential areas of concern.

In parallel, interviews were conducted with parents and educators to understand their experiences, concerns, and challenges regarding children's online gaming. These conversations explored their awareness of gaming-related risks, their ability to manage safety settings, and the types of guidance they need. Their feedback helped connect the technical findings with real-world experiences and ensured that the project's outcomes addressed practical needs.

The findings informed the development of the interactive GameWise online toolkit, which translates technical research into accessible resources, including platform-specific guides, step-by-step instructions, checklists, and practical examples. The toolkit helps parents and educators better understand games, recognise potential risks, and use available safety features to support children.

Ultimately, GameWise promotes a more informed and evidence-based approach to child online safety by combining technical investigation, scenario-based testing, comparative analysis, and feedback from parents and educators to empower adults to guide children towards safer gaming experiences.`
        },
        {
          id: "tijana-jevric",
          name: "Tijana Jevrić",
          /* The work page: opens at #2026-tijana-jevric/work. Text from the artist's PDF (English version). */
          work: {
            title: "I Think, Therefore I Am Generated",
            author: "Tijana Jevrić",
            linkLabel: "View full project",
            hero: { src: "images/work/2026/tijana-jevric/hero-collage.jpg", alt: "Collage: the words always prepared and scared on black, the artist facing her silver-suited digital double, and lines of code", caption: "I Think, Therefore I Am Generated, 2026." },
            body: [
              `Since the beginning of its existence, humankind has left traces behind. What has changed throughout history is the form in which the trace is left, and the question of who, or what, preserves it. Today we leave digital traces almost unconsciously, through clicks, searches, photographs, locations and health data. What appears to be a banal interaction with a screen is in fact a continuous archiving of our identity in systems whose mechanisms we rarely understand. Boris Groys (1947) describes this shift in radical terms, claiming that "reality itself is secondary to the archive: it is everything that remained outside of it." The legacy of the contemporary person paradoxically becomes larger in volume, yet essentially poorer than what earlier generations left behind. A digital record can remember a voice and a word, but it cannot remember pain, fatigue, doubt or suffering, because suffering cannot be reduced to data.`,
              `I Think, Therefore I Am Generated is the third part of a research line that comprises three interconnected works. In the first, Registrovani (2022), I start from an MRI scan of my brain, a raw medical datum that I interpret and edit into a video work. In Whose Garden Was This (2024), a physical performance meets artificial intelligence to which control is partially surrendered. In the third and final phase, personal data, medical findings, search history and social media archive are entirely handed over to a system that builds a digital double capable of giving orders and making choices, rather than listening. This gradation, from interpretation through partial surrender to the full autonomy of a generated voice, is not accidental.`,
              { images: [
                  { src: "images/work/2026/tijana-jevric/registered-2022.jpg", alt: "A visitor stands before a large glowing blue projection of a brain in a dark hall" },
                  { src: "images/work/2026/tijana-jevric/whose-garden-2024.jpg", alt: "Visitors in a white gallery watch a projected figure of a woman in a silver suit" }
                ],
                caption: "Left: Registered, 2022, SKCNS Fabrika, Novi Sad (RS). Photo: Lea Bodor. Right: Whose Garden Was This, 2024, SKCNS Fabrika, Novi Sad (RS). Photo: Huszár Dávid." },
              `It leads to a central question: in relation to me and my avatar, who occupies the position of master, and who that of slave? Byung-Chul Han (1959) connects this question to Hegel's dialectic and observes that "contrary to what Hegel assumed, work does not liberate the slave. The slave remains enslaved to work. Now the slave compels the master to work as well. Today's dialectic of master and slave means a totalization of work." In this piece, that totalization is concrete. I work on building my own double, recording, noting and collecting material, while the double, once built, has nothing to do except generate and create. Han condenses this in one sentence: "Humans are now master and slave at the same time." The digitized, networked subject is the "panopticon of itself," in which there is no difference between guard and prisoner.`,
              `What this work adds is the gendered dimension of the reversal, which cannot be separated from the fact that I built the double as a woman. Donna Haraway (1944) writes that the cyborg "changes what counts as women's experience." The digital double is therefore not gender neutral, nor can it be. She is conceived as a woman shaped by a feminist and post-patriarchal perspective, free of self-doubt, more determined, liberated from precisely those traits that patriarchal society traditionally codes as weakness: fatigue, doubt, pain, hesitation and emotion. As a better version of me, fed on ideals and expectations, she begins to instruct and command me, taking into account my origins and all my weaknesses and flaws. In this way I become the maidservant of my own idealized reflection. What takes shape is a concrete illustration of a structure in which a woman is never good enough, not only measured against external expectations but also against her own technologically produced projection of herself.`,
              { images: [
                  { src: "images/work/2026/tijana-jevric/transformation-rules.jpg", alt: "Green code on a black screen listing transformation rules, such as turning burnout into optimal resource management" }
                ],
                caption: "Transformation rules that turn human traits into the avatar’s traits. I Think, Therefore I Am Generated, 2026." },
              `My aim is to point to what has long been documented at the systemic level as an infrastructure of exploitation of data, labour and resources, now reduced to a single body: what the internet, left to itself, builds out of a user who is unaware of the full extent of what happens to their data. The question of networked privacy, as posed by Danah Boyd (1977), takes on a concrete face here. Had I used encrypted software and every privacy protection tool, this work would have no point, because it would show an exception. I believe that personal involvement in the system is what makes the work honest, since I do not speak about data exploitation from a distance, but from the position of someone who for years was carelessly part of the same process the work tries to make visible. Precisely through this gesture, a conscious sacrifice of privacy under somewhat controlled conditions, I try to expose the danger of the technological fetishism that surrounds us every day.`,
              `The language model (Llama 3.1, eight billion parameters) was downloaded and installed in a new, isolated environment before I entered a single piece of personal data. It arrives fully trained on an enormous base, trillions of words from books, articles, forums, debates and encyclopaedias. To that base I add my personal archive and what is harder to qualify, what makes a person human: humour, the way I react when I am uncomfortable, everything that makes me specific. What emerges is an entity that, from its very inception, possesses a superhuman breadth of general knowledge. The system was developed within the SHARE Digital Security Fellowship in 2026, with Andrej Petrovski, and runs exclusively on an isolated computer.`,
              { images: [
                  { src: "images/work/2026/tijana-jevric/chat-2026.jpg", alt: "A chat window where the digital double, Tina Star, answers questions about her fears and where she is from" }
                ],
                caption: "A conversation with the digital double, Tina Star. I Think, Therefore I Am Generated, 2026.", size: "small" },
              `Interaction with the audience is equally important. The visitor talks to the double, asks her questions, confesses to her, spends time with her. For precisely this reason the work cannot be published online. The model would then run continuously and consume real computing and energy resources, and every new interaction would add data the model has to process, which is the very process of extraction and exploitation the work tries to highlight rather than contribute to. The digital double therefore exists within a limited gesture of sacrifice. The central question of the work is: which of the two systems, real or virtual, is ultimately unsustainable? The work offers no final answer, but attempts to make the question visible.`
            ]
          },
          photo: "",
          from: "",
          projectTitle: "I Think, Therefore I Am Generated",
          outputUrl: "",
          outputLabel: "See the final output",
          bio: `Tijana Jevrić is a multimedia artist from Novi Sad working with site-specific and audiovisual installations and holographic projections. Her practice focuses on the impact of media culture on identity and social reality. She completed her master’s studies at the Department of New Media, Academy of Arts, University of Novi Sad.

She was a scholarship student at the Academy and received the Dragan Rakić Award for best work in new media (2020). She is a winner of the Inclusive Gallery and Young Serbian public calls within the European Capital of Culture Novi Sad (2021). “Mileva: Decoding,” on which she was Art Director, received the Bronze Medal at the Eventex Awards 2026. In 2024 she was Lead Artist of the UNESCO Creative Cities Network project “The Position of Identity in Contemporary Reality.”

Her work has been presented at the Cultural Centre of Serbia in Paris, the Museum of Contemporary Art of Vojvodina, and Ars Electronica (Concrete House Global Gallery) in Linz. Her group exhibitions include “On the Paths of Serbian Art 1923–2023: From Konjović to Marina Abramović,” “Likovna Jesen,” the Montenegrin Art Salon “13th November,” and the Danube Dialogues festival.

She has worked as creative coordinator on projects at BelArt Gallery and Danube Dialogues, including Creative Europe projects, and was chief project manager of MOST Serbia / Art Market Budapest.

She is a member of the Association of Fine Artists of Vojvodina (SULUV) and of the Organizing Committee of the AIMs seminar.`,
          project: `I Think, Therefore I Am Generated is a digital performance and multi-phase artistic installation that investigates what happens when a woman’s publicly available digital traces are assembled into an AI avatar without her active consent and what kind of identity emerges from that process when the woman herself controls the assembly.

The project grows directly from a research trajectory spanning nearly a decade. In 2017, Jevrić tracked a woman for ninety consecutive days using location data the subject had shared without understanding the implications. The gap between what the subject believed she had given and what she had actually disclosed became the conceptual engine of the work and has driven every project since, through MRI brain scans transformed into holographic installations, through sound recordings along the Danube gathered with deaf and visually impaired participants, and most recently through AI-generated avatars placed alongside their human originals in Whose Garden Was This (2024). In each case, data is generative rather than illustrative: it determines the form the work takes.

The current project takes that logic to its furthest point. Jevrić constructs an AI avatar fed by all publicly available information about herself: her artworks and concepts, theoretical literature, references from art history and contemporary new media practice, and personal information she deliberately chooses to input. Private communications, browser history, and third-party data are excluded. The avatar is built using a Retrieval-Augmented Generation architecture on top of an existing language model, hosted in an isolated environment with access restricted to protect data integrity.

What distinguishes this avatar from a standard AI assistant is the interpretive layer embedded in its character. She is shaped by a feminist, post-patriarchal perspective specifically, by a critical awareness of how women in the Balkans are constructed through media, culture, and algorithmic systems. This is implemented not only through the dataset but through a foundational character prompt that frames how she processes and responds to everything she knows. She is sharp, progressive, and rigorous. She is, by design, better than her source.

The project unfolds across three phases. The first, realized for the October 2026 exhibition, is an isolated chatbot environment in which the public can interact with the avatar directly, asking questions, provoking her, testing the limits of what she knows and how she responds. The second phase introduces a realistic 3D model with live voice communication, bringing the avatar into physical space as a speaking presence. The third and most conceptually radical phase inverts the relationship entirely: the avatar becomes Jevrić’s artistic mentor, assigning her works to make. She asks, the avatar conceives, and Jevrić executes physically what the avatar generates.

The project is developed with the support of the SHARE Foundation Digital Security Fellowship, whose technical and investigative expertise has been essential to understanding the infrastructure of biometric data extraction and to building the methodological foundation for working with personal data responsibly. The fellowship has made it possible to approach this work with the rigor it requires, not as an approximation of a question, but as a genuine investigation into one.`
        }

      ]
    }

    ,
    /* 2027 shows as a "2027 Coming Soon!" button that can't be clicked.
       When the fellows are ready: delete the line  comingSoon: true,  and fill in the fellows
       (copy one fellow block from 2026 as a starting point). */
    "2027": {
      comingSoon: true,
      intro: "",
      fellows: []
    }
  }
};
